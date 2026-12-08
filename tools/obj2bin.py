"""OBJ -> ValidPlan 3D model (hid-3d.bin + hid-3d.json).

Usage:
    python obj2bin.py "hid 3d.obj" hid-3d [cell_size_m]

Every OBJ group (= one IFC/Revit element) is simplified separately by vertex
clustering: vertices closer than `cell_size_m` (default 0.04 m) are merged.
Because each element is processed on its own, small elements (railings, bolts,
bearings) never disappear and never melt into neighbouring elements.
If an element is smaller than the cell size, it is kept unsimplified.

Requires: Python 3 + numpy  (pip install numpy)
"""
import json
import sys

import numpy as np

src, out = sys.argv[1], sys.argv[2]
cell = float(sys.argv[3]) if len(sys.argv) > 3 else 0.04

# ---- 1. read OBJ --------------------------------------------------------
verts = []
groups = []  # [group_name, material_name, [(a, b, c), ...]]
cur_g, cur_m = "0", "MATERIAL_NOT_DEFINED"
groups.append([cur_g, cur_m, []])
with open(src, "r", errors="ignore") as fh:
    for line in fh:
        tag = line[:2]
        if tag == "v ":
            p = line.split()
            verts.append((float(p[1]), float(p[2]), float(p[3])))
        elif tag == "f ":
            idx = [int(t.split("/")[0]) for t in line.split()[1:]]
            for i in range(1, len(idx) - 1):  # fan-triangulate polygons
                groups[-1][2].append((idx[0], idx[i], idx[i + 1]))
        elif tag == "g ":
            cur_g = line[2:].strip()
            groups.append([cur_g, cur_m, []])
        elif line.startswith("usemtl"):
            cur_m = line.split(None, 1)[1].strip()
            groups.append([cur_g, cur_m, []])

V = np.asarray(verts, dtype=np.float64)
groups = [g for g in groups if g[2]]
source_triangles = sum(len(g[2]) for g in groups)
print(f"read {len(V)} vertices, {len(groups)} element groups, {source_triangles} triangles")


def drop_degenerate(tri):
    ok = (tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])
    tri = tri[ok]
    if len(tri) == 0:
        return tri
    _, first = np.unique(np.sort(tri, axis=1), axis=0, return_index=True)
    return tri[np.sort(first)]


# ---- 2. simplify each element separately ---------------------------------
positions, materials = [], {}
base = 0
for name, material, faces in groups:
    F = np.asarray(faces, dtype=np.int64)
    F = np.where(F > 0, F - 1, F + len(V))  # OBJ is 1-based, negative = relative
    used, local = np.unique(F, return_inverse=True)
    pts, tri = V[used], local.reshape(-1, 3)

    key = np.floor(pts / cell).astype(np.int64)
    _, cluster, counts = np.unique(key, axis=0, return_inverse=True, return_counts=True)
    cluster = cluster.reshape(-1)
    merged = np.zeros((counts.size, 3))
    np.add.at(merged, cluster, pts)
    merged /= counts[:, None]
    simplified = drop_degenerate(cluster[tri])

    if len(simplified) >= 4:
        pts, tri = merged, simplified
    else:
        tri = drop_degenerate(tri)  # tiny element: keep it as it is
    if len(tri) == 0:
        continue

    positions.append(pts)
    materials.setdefault(material, []).append(tri + base)
    base += len(pts)

# ---- 3. normalise to the viewer's coordinate system ---------------------
P = np.concatenate(positions)
lo, hi = P.min(0), P.max(0)
center = (lo + hi) / 2
scale = 3.0 / (hi - lo).max()  # longest side = 3 viewer units
P = (P - center) * scale
P = np.stack([P[:, 0], P[:, 2], -P[:, 1]], axis=1).astype("<f4")  # Z-up -> Y-up

# ---- 4. write .bin (positions + indices) and .json (description) --------
index_parts, material_list, start = [], [], 0
for name, parts in materials.items():
    T = np.concatenate(parts).astype("<u4").reshape(-1)
    material_list.append({"name": name, "start": start, "count": int(T.size)})
    index_parts.append(T)
    start += T.size
I = np.concatenate(index_parts)

with open(out + ".bin", "wb") as fh:
    fh.write(P.tobytes())
    fh.write(I.tobytes())

header = {
    "format": "validplan-mesh-v1",
    "source": src.replace("\\", "/").split("/")[-1],
    "cellSize": cell,
    "vertexCount": int(len(P)),
    "indexCount": int(I.size),
    "triangleCount": int(I.size // 3),
    "sourceTriangles": source_triangles,
    "elements": len(groups),
    "binary": out.replace("\\", "/").split("/")[-1] + ".bin",
    "layout": "little endian: Float32 x,y,z * vertexCount, then Uint32 index * indexCount",
    "materials": material_list,
}
with open(out + ".json", "w") as fh:
    json.dump(header, fh, indent=2)
print(f"wrote {header['triangleCount']} triangles, {header['vertexCount']} vertices, "
      f"{(P.nbytes + I.nbytes) / 1e6:.1f} MB")
