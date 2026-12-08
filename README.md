# ValidPlan weboldal – átadási csomag

Statikus weboldal: sima HTML + CSS + JavaScript. Nincs build lépés, nincs keretrendszer, nincs `npm install`.
Bármilyen tárhelyre feltölthető úgy, ahogy van: a mappa teljes tartalmát kell felmásolni.

## Megnyitás a saját gépen

A modell és a `content-overrides.json` csak HTTP-n keresztül töltődik be. Ha a HTML-t duplakattintással (`file://`) nyitod meg,
az oldal megjelenik, de a 3D modell és a felülírások nem. Indíts inkább egy helyi szervert a mappában:

```sh
python3 -m http.server 8000
```

Ezután nyisd meg ezt: http://localhost:8000/index.html

VS Code-ban a „Live Server” bővítmény ugyanezt csinálja.

## Mappaszerkezet

```
index.html            főoldal
about.html            Rólunk
building.html         Magasépítés
bridges.html          Hidak + 3D hídmodell
expertise.html        Szakértelem
references.html       Referenciák (PDF-ek)
process.html          Folyamat
contact.html          Kapcsolat (mailto űrlap)
intro.html            animált logós nyitóképernyő (munkamenetenként egyszer)
szerkeszto.html       HELYI tartalomszerkesztő (csak localhoston működik, ne töltsd fel)
admin.js              a szerkesztő logikája

styles.css            minden stílus (a fájl végén a 2026-12-es layout javítások)
js/translations.js    MINDEN szöveg HU / EN / DE nyelven
js/bridge-viewer.js   3D hídmodell nézegető (WebGL)
js/main.js            menü, nyelvváltás, intro, felülírások, referenciák, űrlap, animációk
content-overrides.json  tartalom-felülírások és új referenciák (lásd lent)

references/           referencia PDF-ek és előnézeti képek
references/contents/  3D modell (hid-3d.json + hid-3d.bin + anyagfájl), profilkép
tools/obj2bin.py      új 3D modell készítése OBJ exportból
```

A HTML oldalak ebben a sorrendben töltik be a scripteket: `translations.js` → `bridge-viewer.js` → `main.js`.

## Szövegek módosítása

Minden látható szöveg a `js/translations.js` fájlban van, nyelvenként (`hu`, `en`, `de`) azonos kulcsokkal.
A HTML-ben az elemek a `data-i18n="kulcs"` attribútummal hivatkoznak rájuk, például:

```html
<h1 data-i18n="bridges.title">A forma a teherúttal kezdődik</h1>
```

Ilyenkor a `translations.js` fájlban a `hu.bridges.title`, `en.bridges.title` és `de.bridges.title` értéke jelenik meg.
A HTML-be írt szöveg csak tartalék, amíg a script betölt.

- **Új szöveg:** adj hozzá egy kulcsot mindhárom nyelvhez, és tedd rá a `data-i18n` attribútumot a HTML elemre.
- **Attribútumok** (pl. `aria-label`, `content`): `data-i18n-attr="aria-label:nav.aria"`.

## Moduláris bővítés kód nélkül: `content-overrides.json`

Ez a fájl a forráskód módosítása nélkül írhat felül szövegeket és adhat hozzá új referenciákat.
Az oldal minden betöltéskor beolvassa. Ha a fájl hiányzik vagy hibás, az oldal ettől még működik.

```json
{
  "settings": { "defaultLanguage": "hu" },
  "content": {
    "hu": { "bridges": { "title": "Új cím a hidak oldalra" } },
    "en": {},
    "de": {}
  },
  "references": [
    {
      "title": "M0 felüljáró",
      "meta": "Közúti híd",
      "copy": "Rövid leírás a projektről.",
      "url": "references/uj-referencia.pdf"
    }
  ]
}
```

- A `content` alatt ugyanazok a kulcsok használhatók, mint a `translations.js` fájlban. Elég csak azt megadni, ami változik.
- A `references` listában lévő tételek automatikusan új kártyaként jelennek meg a Referenciák oldalon.
  A PDF-et másold a `references/` mappába.

### Kényelmesebben: a helyi szerkesztő

Ha a helyi szerver fut, nyisd meg ezt: http://localhost:8000/szerkeszto.html

Itt űrlapon szerkesztheted a szövegeket és PDF referenciákat adhatsz hozzá. Az eredményt a
**„content-overrides.json export”** gombbal töltheted le. Ezzel cseréld le a mappában lévő fájlt, és töltsd fel a szerverre.
A szerkesztő csak a saját gépen (localhost) indul el, ezért nem kér jelszót. Ne töltsd fel a szerverre.

## Új oldal hozzáadása

1. Másold le a hozzá leginkább hasonló oldalt (pl. `expertise.html`), és nevezd át.
2. Írd át a `<main class="page-main">` tartalmát. A fejléc, a lábléc és a scriptek maradhatnak.
3. Vedd fel a menübe: a `<nav class="nav-links">` részt minden oldalon frissíteni kell, mert minden oldal saját fejlécet tartalmaz.
4. Az új szövegek kulcsait vedd fel a `translations.js` fájlba.

A layout magától rendben lesz, ha a szekciók a `.page-main` elemen belül vannak.
A fő szélességet két CSS-változó adja a `styles.css` végén: `--page-max` (max. 1180 px) és `--page-gutter` (oldalmargó).
Ne adj külön `width` vagy `margin` értéket a szekcióknak, mert ez okozta a korábbi elcsúszásokat.

## 3D hídmodell

A nézegető a `bridges.html` `[data-bridge-viewer]` elemébe rajzol, saját WebGL kóddal, külső könyvtár nélkül.
Kezelése: húzással forgat, görgővel vagy csúszkával nagyít, mobilon két ujjal nagyít.

A modell két fájlból áll:
- `references/contents/hid-3d.json`: leírás (anyagok, csúcsszám, a bináris fájl neve),
- `references/contents/hid-3d.bin`: a geometria.

A színek az anyagnevek alapján dőlnek el (`displayMaterialColor` a `bridge-viewer.js` fájlban).

### Modell cseréje vagy új modell

1. Exportáld a modellt OBJ-ba (Revitből, vagy IFC-ből pl. BlenderBIM / IfcConvert segítségével).
2. Futtasd ezt (kell hozzá Python 3 és numpy: `pip install numpy`):
   ```sh
   python3 tools/obj2bin.py "uj modell.obj" references/contents/uj-modell 0.04
   ```
   Az utolsó szám az egyszerűsítés mértéke méterben: kisebb szám részletesebb modellt és nagyobb fájlt ad.
   0.03 és 0.06 között érdemes próbálgatni, 0.05-nél kb. 8 MB lesz a fájl.
3. Állítsd be a HTML-ben: `<div class="bridge-viewport" data-bridge-viewer data-bridge-model="references/contents/uj-modell.json" ...>`.

A script az OBJ minden elemét (csoportját) külön egyszerűsíti, így a kis elemek (korlát, saruk, lépcső) nem tűnnek el.
A korábbi render hibát pont az okozta, hogy a régi konverzió csak a legnagyobb háromszögeket tartotta meg.

## Feltöltés szerverre

Másold fel a teljes mappát, kivéve ezeket: `szerkeszto.html`, `admin.js`, `tools/`, `README.md`.
Ha ezek mégis fennmaradnak, az sem baj, mert a szerkesztő élesben nem indul el.

A `.bin` fájlt a szerver `application/octet-stream` típussal szolgálja ki, ez szinte mindenhol alapértelmezett.

## A 2026-12-es javítások

- **Elcsúszások:** az aloldalak szekciói 16 px-lel beljebb kezdődtek, mint a fejléc és a hero, mert a margók duplán számolódtak.
  Mostantól minden fő blokk egy közös szélességet használ.
- **Összecsúszás:** a hero íves díszvonala keskeny kijelzőn átfutott a címen, ezért 1100 px alatt el van rejtve.
  A 3D nézetben a „drag rotate” felirat a zoom sáv alá csúszott, ezért 1060 px alatt el van rejtve.
- **3D modell:** újragenerálva az eredeti OBJ-ból. Mind a 607 elem megvan, a cölöpök és pillérek tömörek.
  A kamera mobilon automatikusan hátrébb lép, a megvilágítás kétoldalas, a mélységi puffer pontosabb.
- **Kód:** a korábbi egyetlen `script.js` fájl három részre bontva (szövegek, 3D nézegető, oldallogika). A működés nem változott.
