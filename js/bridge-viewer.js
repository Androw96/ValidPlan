/* ==========================================================================
   ValidPlan – 3D HÍDMODELL NÉZEGETŐ (WebGL)
   A bridges.html [data-bridge-viewer] elemét tölti fel. A modell:
     references/contents/hid-3d.json  – leírás (anyagok, méretek)
     references/contents/hid-3d.bin   – geometria (bináris)
   Másik modell: data-bridge-model="út/a/modell.json" a viewer elemen.
   Új modell készítése OBJ-ból: tools/obj2bin.py (lásd README).
   ========================================================================== */
function colorFromMtl(values) {
  const channels = values
    .slice(0, 3)
    .map((value) => Math.max(0, Math.min(255, Math.round(Number(value) * 255))));
  return `rgb(${channels.join(", ")})`;
}

function parseMtlMaterials(source) {
  const materials = [];
  let current = null;

  source.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const [keyword, ...values] = trimmed.split(/\s+/);

    if (keyword === "newmtl") {
      const rawName = values.join(" ");
      current = { rawName, name: rawName.replace(/,_/g, ", ").replace(/_/g, " "), color: "#7a7a7a" };
      materials.push(current);
    }

    if (keyword === "Kd" && current) {
      current.color = colorFromMtl(values);
    }
  });

  return materials;
}

function initializeBridgeViewer() {
  const viewer = document.querySelector("[data-bridge-viewer]");
  const scene = document.querySelector("[data-bridge-scene]");
  if (!viewer || !scene) return;

  const canvas = document.querySelector("[data-bridge-canvas]");
  const gl = canvas?.getContext("webgl", { alpha: true, antialias: true, preserveDrawingBuffer: true });
  const materialList = document.querySelector("[data-bridge-materials]");
  const zoomSlider = viewer.querySelector("[data-bridge-zoom-slider]");
  const zoomButtons = viewer.querySelectorAll("[data-bridge-zoom]");
  let rotationX = -10;
  let rotationY = -18;
  let zoom = 1.28;
  let isDragging = false;
  const activePointers = new Map();
  let previousPinchDistance = 0;
  let previousX = 0;
  let previousY = 0;
  let model = null;
  let webglModel = null;
  let webglProgram = null;
  let materialMap = new Map();
  let renderRequested = false;

  const applyRotation = () => {
    scene.style.setProperty("--bridge-rot-x", `${rotationX}deg`);
    scene.style.setProperty("--bridge-rot-y", `${rotationY}deg`);
    scene.style.setProperty("--bridge-zoom", zoom.toFixed(3));
    requestModelRender();
  };

  const setZoom = (value) => {
    zoom = Math.max(0.6, Math.min(2.9, value));
    if (zoomSlider) zoomSlider.value = zoom.toFixed(2);
    applyRotation();
  };

  const setMaterials = (materials) => {
    const concrete = materials.find((item) => item.name.toLowerCase().includes("concrete"));
    const asphalt = materials.find((item) => item.name.toLowerCase().includes("asphalt"));
    const darkSteel = materials.find((item) => item.name.toLowerCase().includes("dark gray"));

    if (concrete) scene.style.setProperty("--bridge-concrete", concrete.color);
    if (asphalt) scene.style.setProperty("--bridge-asphalt", asphalt.color);
    if (darkSteel) scene.style.setProperty("--bridge-steel-dark", darkSteel.color);
    materialMap = new Map(materials.map((material) => [material.rawName || material.name, material]));

    if (materialList) {
      materialList.innerHTML = "";
      materials.forEach((material) => {
        const chip = document.createElement("span");
        chip.style.setProperty("--material-color", material.color);
        chip.textContent = material.name;
        materialList.append(chip);
      });
    }
  };

  const resizeCanvas = () => {
    if (!canvas) return;
    const rect = viewer.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
    const width = Math.max(1, Math.round(rect.width * ratio));
    const height = Math.max(1, Math.round(rect.height * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    }
    if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const colorToArray = (color) => {
    const match = color.match(/\d+/g);
    if (!match) return [0.56, 0.64, 0.72];
    return match.slice(0, 3).map((value) => Math.max(0, Math.min(1, Number(value) / 255)));
  };

  const displayMaterialColor = (materialName, materialInfo) => {
    const name = materialName.toLowerCase();
    if (name.includes("asphalt")) return "rgb(102, 107, 104)";
    if (name.includes("dark gray")) return "rgb(80, 86, 84)";
    if (name.includes("steel")) return "rgb(205, 211, 209)";
    if (name.includes("concrete")) return "rgb(158, 164, 160)";
    if (name.includes("material_not_defined")) return "rgb(128, 134, 132)";
    return materialInfo?.color || "rgb(150, 156, 154)";
  };

  const multiplyMatrix = (a, b) => {
    const out = new Float32Array(16);
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        out[col * 4 + row] =
          a[0 * 4 + row] * b[col * 4 + 0] +
          a[1 * 4 + row] * b[col * 4 + 1] +
          a[2 * 4 + row] * b[col * 4 + 2] +
          a[3 * 4 + row] * b[col * 4 + 3];
      }
    }
    return out;
  };

  const perspectiveMatrix = (fieldOfView, aspect, near, far) => {
    const f = 1 / Math.tan(fieldOfView / 2);
    const rangeInv = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (near + far) * rangeInv, -1,
      0, 0, near * far * rangeInv * 2, 0
    ]);
  };

  const translationMatrix = (x, y, z) => new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    x, y, z, 1
  ]);

  const rotationXMatrix = (angle) => {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return new Float32Array([
      1, 0, 0, 0,
      0, c, s, 0,
      0, -s, c, 0,
      0, 0, 0, 1
    ]);
  };

  const rotationYMatrix = (angle) => {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return new Float32Array([
      c, 0, -s, 0,
      0, 1, 0, 0,
      s, 0, c, 0,
      0, 0, 0, 1
    ]);
  };

  const compileShader = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || "Shader compile failed");
    }
    return shader;
  };

  const createWebglProgram = () => {
    if (!gl) return null;
    const vertexShader = compileShader(gl.VERTEX_SHADER, `
      attribute vec3 aPosition;
      attribute vec3 aNormal;
      attribute vec3 aColor;
      uniform mat4 uMatrix;
      uniform mat4 uNormalMatrix;
      varying vec3 vColor;
      varying float vLight;
      varying float vFacing;
      void main() {
        vec3 normal = normalize((uNormalMatrix * vec4(aNormal, 0.0)).xyz);
        vec3 lightDir = normalize(vec3(-0.34, 0.88, 0.44));
        // abs(): kétoldalas megvilágítás – a fordított irányú lapok sem lesznek feketék
        float light = abs(dot(normal, lightDir));
        vLight = 0.62 + light * 0.58;
        vFacing = abs(normal.z);
        vColor = aColor;
        gl_Position = uMatrix * vec4(aPosition, 1.0);
      }
    `);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, `
      precision mediump float;
      varying vec3 vColor;
      varying float vLight;
      varying float vFacing;
      void main() {
        vec3 rim = vec3(0.18, 0.20, 0.19) * (1.0 - vFacing) * 0.18;
        vec3 color = vColor * vLight + rim;
        gl_FragColor = vec4(color, 1.0);
      }
    `);
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || "Program link failed");
    }
    return {
      program,
      position: gl.getAttribLocation(program, "aPosition"),
      normal: gl.getAttribLocation(program, "aNormal"),
      color: gl.getAttribLocation(program, "aColor"),
      matrix: gl.getUniformLocation(program, "uMatrix"),
      normalMatrix: gl.getUniformLocation(program, "uNormalMatrix")
    };
  };

  const createBuffer = (data) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buffer;
  };

  // A modell indexelt (pozíciók + háromszög-indexek). Lapos árnyaláshoz minden
  // háromszög saját 3 csúcsot és saját normált kap.
  const buildWebglModel = () => {
    if (!gl || !model) return null;
    const { positions: source, indices } = model;
    const triangleTotal = indices.length / 3;
    const positions = new Float32Array(triangleTotal * 9);
    const normals = new Float32Array(triangleTotal * 9);
    const colors = new Float32Array(triangleTotal * 9);
    let offset = 0;

    model.materials.forEach((material) => {
      const base = colorToArray(displayMaterialColor(material.name, materialMap.get(material.name)));
      for (let i = material.start; i < material.start + material.count; i += 3) {
        const a = indices[i] * 3;
        const b = indices[i + 1] * 3;
        const c = indices[i + 2] * 3;
        const ux = source[b] - source[a];
        const uy = source[b + 1] - source[a + 1];
        const uz = source[b + 2] - source[a + 2];
        const vx = source[c] - source[a];
        const vy = source[c + 1] - source[a + 1];
        const vz = source[c + 2] - source[a + 2];
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        const length = Math.hypot(nx, ny, nz) || 1;
        nx /= length;
        ny /= length;
        nz /= length;

        [a, b, c].forEach((vertex) => {
          positions.set([source[vertex], source[vertex + 1], source[vertex + 2]], offset);
          normals.set([nx, ny, nz], offset);
          colors.set(base, offset);
          offset += 3;
        });
      }
    });

    return {
      positionBuffer: createBuffer(positions),
      normalBuffer: createBuffer(normals),
      colorBuffer: createBuffer(colors),
      vertexCount: offset / 3
    };
  };

  const renderWebglModel = () => {
    if (!gl || !webglProgram || !webglModel || !canvas) return false;
    resizeCanvas();
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.CULL_FACE);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(webglProgram.program);

    const aspect = canvas.width / Math.max(1, canvas.height);
    // A kamera távolsága a nézet arányához igazodik, így keskeny (mobil)
    // nézetben sem lóg ki a híd oldalt. Asztali nézetben ez a régi 5.65.
    const fieldOfView = (32 * Math.PI) / 180;
    const fitDistance = Math.max(5.65, 2.2 / (Math.tan(fieldOfView / 2) * aspect));
    // near/far szűk tartomány = pontosabb mélységi puffer, nincs "villódzó" felület
    const projection = perspectiveMatrix(fieldOfView, aspect, 0.5, 40);
    const translate = translationMatrix(0, -0.06, -fitDistance / zoom);
    const rotateX = rotationXMatrix((rotationX * Math.PI) / 180);
    const rotateY = rotationYMatrix((rotationY * Math.PI) / 180);
    const view = multiplyMatrix(translate, multiplyMatrix(rotateX, rotateY));
    const matrix = multiplyMatrix(projection, view);
    const normalMatrix = multiplyMatrix(rotateX, rotateY);

    gl.uniformMatrix4fv(webglProgram.matrix, false, matrix);
    gl.uniformMatrix4fv(webglProgram.normalMatrix, false, normalMatrix);

    gl.bindBuffer(gl.ARRAY_BUFFER, webglModel.positionBuffer);
    gl.enableVertexAttribArray(webglProgram.position);
    gl.vertexAttribPointer(webglProgram.position, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, webglModel.normalBuffer);
    gl.enableVertexAttribArray(webglProgram.normal);
    gl.vertexAttribPointer(webglProgram.normal, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, webglModel.colorBuffer);
    gl.enableVertexAttribArray(webglProgram.color);
    gl.vertexAttribPointer(webglProgram.color, 3, gl.FLOAT, false, 0, 0);

    gl.drawArrays(gl.TRIANGLES, 0, webglModel.vertexCount);
    return true;
  };

  const renderModel = () => {
    renderRequested = false;
    renderWebglModel();
  };

  function requestModelRender() {
    if (!model || renderRequested) return;
    renderRequested = true;
    window.requestAnimationFrame(renderModel);
  }

  viewer.classList.add("is-model-loading");

  const materialRequest = fetch("references/contents/hid%203d.mtl")
    .then((response) => (response.ok ? response.text() : Promise.reject(new Error("MTL not found"))))
    .then((source) => setMaterials(parseMtlMaterials(source)))
    .catch(() => {
      if (materialList) materialList.innerHTML = "<span>Anyagfájl nem tölthető be</span>";
    });

  // A modell két fájl: egy kis leíró JSON és a bináris geometria (.bin).
  // Új modellhez lásd: tools/obj2bin.py és a README "3D modell cseréje" része.
  const modelDescriptionPath = viewer.dataset.bridgeModel || "references/contents/hid-3d.json";
  const loadBridgeModel = async () => {
    const descriptionResponse = await fetch(modelDescriptionPath);
    if (!descriptionResponse.ok) throw new Error("3D model description not found");
    const description = await descriptionResponse.json();
    const binaryUrl = new URL(description.binary, new URL(modelDescriptionPath, window.location.href));
    const binaryResponse = await fetch(binaryUrl);
    if (!binaryResponse.ok) throw new Error("3D model binary not found");
    const buffer = await binaryResponse.arrayBuffer();
    return {
      materials: description.materials,
      positions: new Float32Array(buffer, 0, description.vertexCount * 3),
      indices: new Uint32Array(buffer, description.vertexCount * 12, description.indexCount)
    };
  };

  const modelRequest = gl
    ? loadBridgeModel()
        .then((payload) => {
          model = payload;
          viewer.classList.add("is-model-loaded");
        })
        .catch((error) => {
          console.warn("ValidPlan 3D modell:", error);
          viewer.classList.remove("is-model-loaded");
        })
    : Promise.resolve();

  Promise.allSettled([materialRequest, modelRequest]).finally(() => {
    if (gl && model && !webglModel) {
      try {
        webglProgram = createWebglProgram();
        webglModel = buildWebglModel();
        viewer.classList.add("is-webgl-model");
      } catch {
        webglProgram = null;
        webglModel = null;
        viewer.classList.remove("is-webgl-model");
      }
    }
    viewer.classList.remove("is-model-loading");
    requestModelRender();
  });

  viewer.addEventListener("pointerdown", (event) => {
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    isDragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
    previousPinchDistance = 0;
    viewer.setPointerCapture?.(event.pointerId);
  });

  viewer.addEventListener("pointermove", (event) => {
    if (!activePointers.has(event.pointerId)) return;
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (activePointers.size >= 2) {
      const points = [...activePointers.values()];
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      if (previousPinchDistance) {
        setZoom(zoom + (distance - previousPinchDistance) * 0.0045);
      }
      previousPinchDistance = distance;
      return;
    }

    if (!isDragging) return;
    const deltaX = event.clientX - previousX;
    const deltaY = event.clientY - previousY;
    previousX = event.clientX;
    previousY = event.clientY;
    rotationY += deltaX * 0.35;
    rotationX = Math.max(-82, Math.min(72, rotationX - deltaY * 0.34));
    applyRotation();
  });

  ["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
    viewer.addEventListener(eventName, (event) => {
      activePointers.delete(event.pointerId);
      isDragging = activePointers.size > 0;
      previousPinchDistance = 0;
    });
  });

  viewer.addEventListener("wheel", (event) => {
    event.preventDefault();
    setZoom(zoom - event.deltaY * 0.0014);
  }, { passive: false });

  zoomButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setZoom(zoom + (button.dataset.bridgeZoom === "in" ? 0.16 : -0.16));
    });
  });

  zoomSlider?.addEventListener("input", () => {
    setZoom(Number(zoomSlider.value));
  });

  window.addEventListener("resize", requestModelRender);
  applyRotation();
}
