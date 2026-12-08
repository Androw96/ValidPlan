// A szerkesztő csak localhoston fut, és ott jelszó nélkül nyílik meg,
// ezért a nyilvános repóban nincs tárolt jelszó-hash.
const defaultAdminHash = "";
const fallbackAdminHashes = [];
const adminHashKey = "validplan-admin-key-hash";
const adminSessionKey = "validplan-admin-session";
const adminAttemptKey = "validplan-admin-attempts";
const adminLockKey = "validplan-admin-lock-until";
const contentKey = window.ValidPlanContentOverrideKey || "validplan-content-overrides";
const settingsKey = window.ValidPlanSettingsOverrideKey || "validplan-site-settings";
const referenceKey = window.ValidPlanReferenceStorageKey || "validplan-local-references";
const localHosts = ["", "localhost", "127.0.0.1", "::1"];
const isLocalAdmin = localHosts.includes(window.location.hostname);

if (!isLocalAdmin) {
  document.body.innerHTML = `
    <main class="admin-shell">
      <section class="admin-login">
        <div class="admin-brand">
          <img src="logo-nav.png" alt="ValidPlan logó" />
          <span>Admin letiltva</span>
        </div>
        <h1>Nem elérhető</h1>
        <p>Az admin felület biztonsági okból csak lokális gépen használható.</p>
      </section>
    </main>
  `;
  throw new Error("Admin is local-only.");
}

const loginSection = document.querySelector("[data-admin-login]");
const workspace = document.querySelector("[data-admin-workspace]");
const loginForm = document.querySelector("[data-admin-login-form]");
const loginStatus = document.querySelector("[data-admin-login-status]");
const statusLine = document.querySelector("[data-admin-status]");
const fieldContainer = document.querySelector("[data-admin-fields]");
const countLabel = document.querySelector("[data-admin-count]");
const languageSelect = document.querySelector("[data-admin-language]");
const defaultLanguageSelect = document.querySelector("[data-admin-default-language]");
const pageSelect = document.querySelector("[data-admin-page]");
const fileInput = document.querySelector("[data-admin-file]");
const pageGroups = {
  home: {
    label: "Főoldal",
    paths: ["hero", "bridge", "stats", "showcase", "panel"]
  },
  expertise: {
    label: "Szakértelem oldal",
    paths: ["expertise", "page.expertiseLead"]
  },
  about: {
    label: "Rólunk oldal",
    paths: ["about", "page.aboutLead"]
  },
  building: {
    label: "Magasépítés oldal",
    paths: ["building", "page.buildingLead"]
  },
  bridges: {
    label: "Hidak oldal",
    paths: ["bridges", "page.bridgesLead"]
  },
  references: {
    label: "Referenciák oldal",
    paths: ["references", "reference"]
  },
  process: {
    label: "Folyamat oldal",
    paths: ["process", "page.processLead"]
  },
  contact: {
    label: "Kapcsolat oldal",
    paths: ["contact", "page.contactLead"]
  },
  navigation: {
    label: "Menüpontok",
    paths: ["nav"]
  },
  intro: {
    label: "Intro oldal",
    paths: ["intro"]
  },
  site: {
    label: "Közös elemek",
    paths: ["meta", "brand", "nav", "lang", "menu"]
  },
  all: {
    label: "Minden szöveg",
    paths: []
  }
};

let editorContent = {};
let activeLanguage = "hu";
let activePage = "home";
let adminSiteSettings = { defaultLanguage: "hu" };
let localReferences = [];
let isAdminInitialized = false;

function clone(value) {
  return JSON.parse(JSON.stringify(value || {}));
}

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function getStoredAdminHash() {
  return localStorage.getItem(adminHashKey) || defaultAdminHash;
}

function setStatus(message, isError = false) {
  if (!statusLine) return;
  statusLine.textContent = message;
  statusLine.classList.toggle("is-error", isError);
}

function setLoginStatus(message, isError = false) {
  if (!loginStatus) return;
  loginStatus.textContent = message;
  loginStatus.classList.toggle("is-error", isError);
}

function unlockAdmin() {
  sessionStorage.setItem(adminSessionKey, "true");
  loginSection.hidden = true;
  workspace.hidden = false;
  renderFields();
}

function lockAdmin() {
  sessionStorage.removeItem(adminSessionKey);
  workspace.hidden = true;
  loginSection.hidden = false;
}

function isLockedOut() {
  const lockUntil = Number(localStorage.getItem(adminLockKey) || 0);
  return lockUntil > Date.now();
}

function registerFailedAttempt() {
  const attempts = Number(localStorage.getItem(adminAttemptKey) || 0) + 1;
  localStorage.setItem(adminAttemptKey, String(attempts));

  if (attempts >= 5) {
    localStorage.setItem(adminLockKey, String(Date.now() + 10 * 60 * 1000));
    localStorage.removeItem(adminAttemptKey);
  }
}

function resetAttempts() {
  localStorage.removeItem(adminAttemptKey);
  localStorage.removeItem(adminLockKey);
}

function flatten(object, prefix = "") {
  return Object.entries(object || {}).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) return flatten(value, path);
    return [{ path, value: String(value ?? "") }];
  });
}

function setPath(object, path, value) {
  const keys = path.split(".");
  let cursor = object;
  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      cursor[key] = value;
      return;
    }
    cursor[key] = cursor[key] || {};
    cursor = cursor[key];
  });
}

function normalizeSettings(settings = {}) {
  const defaultLanguage = ["hu", "en", "de"].includes(settings.defaultLanguage) ? settings.defaultLanguage : "hu";
  return { defaultLanguage };
}

function getStoredSettings() {
  try {
    const contentPayload = JSON.parse(localStorage.getItem(contentKey) || "{}");
    const savedSettings = JSON.parse(localStorage.getItem(settingsKey) || "{}");
    return normalizeSettings({ ...contentPayload.settings, ...savedSettings });
  } catch {
    localStorage.removeItem(settingsKey);
    return normalizeSettings();
  }
}

function syncSettingsControls() {
  if (defaultLanguageSelect) defaultLanguageSelect.value = adminSiteSettings.defaultLanguage;
}

function buildPayload() {
  return {
    content: editorContent,
    settings: normalizeSettings(adminSiteSettings),
    references: localReferences
  };
}

function entryBelongsToPage(entry) {
  const group = pageGroups[activePage] || pageGroups.home;
  if (!group.paths.length) return true;
  return group.paths.some((path) => entry.path === path || entry.path.startsWith(`${path}.`));
}

function buildContentFromFields() {
  const next = clone(editorContent);
  document.querySelectorAll("[data-content-path]").forEach((field) => {
    setPath(next[activeLanguage], field.dataset.contentPath, field.value);
  });
  return next;
}

function renderFields() {
  if (!fieldContainer) return;

  const entries = flatten(editorContent[activeLanguage] || {}).filter(entryBelongsToPage);

  fieldContainer.innerHTML = "";
  entries.forEach((entry) => {
    const group = document.createElement("label");
    group.className = "admin-field";

    const name = document.createElement("span");
    name.textContent = `${activeLanguage}.${entry.path}`;

    const input = document.createElement("textarea");
    input.value = entry.value;
    input.rows = entry.value.length > 90 ? 4 : 2;
    input.dataset.contentPath = entry.path;

    group.append(name, input);
    fieldContainer.append(group);
  });

  if (countLabel) {
    const group = pageGroups[activePage] || pageGroups.home;
    countLabel.textContent = `${group.label} · ${entries.length} mező`;
  }
}

function saveContent() {
  editorContent = buildContentFromFields();
  localStorage.setItem(contentKey, JSON.stringify(buildPayload()));
  localStorage.setItem(settingsKey, JSON.stringify(adminSiteSettings));
  setStatus("Mentve ebben a böngészőben. Az oldal frissítés után ezt a tartalmat és alapnyelvet használja.");
}

function exportContent() {
  editorContent = buildContentFromFields();
  const payload = {
    project: "ValidPlan",
    type: "content-overrides",
    generatedAt: new Date().toISOString(),
    settings: normalizeSettings(adminSiteSettings),
    content: editorContent,
    references: localReferences
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "content-overrides.json";
  link.click();
  URL.revokeObjectURL(link.href);
  setStatus("content-overrides.json export elkészült. Ezt tudod GitHubon feltölteni vagy bemásolni.");
}

async function copyContent() {
  editorContent = buildContentFromFields();
  await navigator.clipboard.writeText(JSON.stringify(buildPayload(), null, 2));
  setStatus("JSON a vágólapra másolva.");
}

function importContent(file) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      editorContent = clone(parsed.content || parsed);
      adminSiteSettings = normalizeSettings(parsed.settings || adminSiteSettings);
      localReferences = Array.isArray(parsed.references) ? parsed.references : localReferences;
      localStorage.setItem(contentKey, JSON.stringify(buildPayload()));
      localStorage.setItem(settingsKey, JSON.stringify(adminSiteSettings));
      saveReferences();
      syncSettingsControls();
      renderReferenceList();
      renderFields();
      setStatus("Importálva és helyben mentve.");
    } catch {
      setStatus("Nem sikerült beolvasni a JSON fájlt.", true);
    }
  });
  reader.readAsText(file);
}

function getStoredReferences() {
  try {
    return JSON.parse(localStorage.getItem(referenceKey) || "[]");
  } catch {
    localStorage.removeItem(referenceKey);
    return [];
  }
}

function saveReferences() {
  localStorage.setItem(referenceKey, JSON.stringify(localReferences));
}

function renderReferenceList() {
  const list = document.querySelector("[data-admin-reference-list]");
  if (!list) return;
  list.innerHTML = "";

  if (!localReferences.length) {
    list.innerHTML = "<p>Nincs helyben feltöltött referencia PDF.</p>";
    return;
  }

  localReferences.forEach((reference, index) => {
    const row = document.createElement("article");
    row.className = "admin-reference-item";
    row.innerHTML = `
      <div>
        <strong></strong>
        <span></span>
      </div>
      <button type="button">Törlés</button>
    `;
    row.querySelector("strong").textContent = reference.title || reference.fileName || "Referencia";
    row.querySelector("span").textContent = reference.fileName || "";
    row.querySelector("button").addEventListener("click", () => {
      localReferences.splice(index, 1);
      saveReferences();
      renderReferenceList();
      setStatus("Referencia törölve a helyi listából.");
    });
    list.append(row);
  });
}

function addReferenceFromForm(form) {
  const data = new FormData(form);
  const file = data.get("pdf");
  if (!(file instanceof File) || !file.name) {
    setStatus("Válassz ki egy PDF fájlt.", true);
    return;
  }

  if (file.size > 4.5 * 1024 * 1024) {
    setStatus("Ez a PDF túl nagy a böngészős helyi tároláshoz. Tedd inkább külön a repó references mappájába.", true);
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    localReferences.unshift({
      id: `ref-${Date.now()}`,
      title: String(data.get("title") || file.name),
      meta: String(data.get("meta") || "Új referencia"),
      copy: String(data.get("copy") || "Helyben feltöltött PDF referencia."),
      fileName: file.name,
      pdfDataUrl: String(reader.result || ""),
      createdAt: new Date().toISOString()
    });
    saveReferences();
    renderReferenceList();
    form.reset();
    setStatus("PDF referencia hozzáadva. A Referenciák oldalon frissítés után látszik.");
  });
  reader.readAsDataURL(file);
}

loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const key = new FormData(loginForm).get("admin-key");
  const hash = await sha256(String(key || ""));
  const isValidKey = hash === getStoredAdminHash() || fallbackAdminHashes.includes(hash);

  if (isLockedOut() && !isValidKey) {
    setLoginStatus("Túl sok próbálkozás. Próbáld újra később.", true);
    return;
  }

  if (isValidKey) {
    resetAttempts();
    unlockAdmin();
    return;
  }

  registerFailedAttempt();
  setLoginStatus("Hibás admin key.", true);
});

document.querySelector("[data-admin-lock]")?.addEventListener("click", lockAdmin);

languageSelect?.addEventListener("change", () => {
  editorContent = buildContentFromFields();
  activeLanguage = languageSelect.value;
  renderFields();
});

pageSelect?.addEventListener("change", () => {
  editorContent = buildContentFromFields();
  activePage = pageSelect.value;
  renderFields();
});

defaultLanguageSelect?.addEventListener("change", () => {
  adminSiteSettings = normalizeSettings({ defaultLanguage: defaultLanguageSelect.value });
  localStorage.setItem(settingsKey, JSON.stringify(adminSiteSettings));
  setStatus("Globális alapnyelv beállítva. Ez minden publikus oldal első betöltésére vonatkozik.");
});

document.querySelector("[data-admin-save]")?.addEventListener("click", saveContent);
document.querySelector("[data-admin-export]")?.addEventListener("click", exportContent);
document.querySelector("[data-admin-copy]")?.addEventListener("click", () => {
  copyContent().catch(() => setStatus("Nem sikerült a vágólapra másolni.", true));
});
document.querySelector("[data-admin-import]")?.addEventListener("click", () => fileInput?.click());
fileInput?.addEventListener("change", () => {
  const [file] = fileInput.files || [];
  if (file) importContent(file);
});

document.querySelector("[data-admin-reset]")?.addEventListener("click", () => {
  if (!confirm("Biztosan törlöd a helyi tartalmi módosításokat?")) return;
  localStorage.removeItem(contentKey);
  localStorage.removeItem(settingsKey);
  editorContent = clone(window.ValidPlanTranslations || {});
  adminSiteSettings = normalizeSettings();
  syncSettingsControls();
  renderFields();
  setStatus("Helyi módosítások törölve.");
});

document.querySelector("[data-admin-key-form]")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  const value = input.value.trim();

  if (!value.startsWith("Myth0s0k_") || value.length < 32) {
    setStatus("Az új kulcs kezdődjön Myth0s0k_ előtaggal, és legyen legalább 32 karakter.", true);
    return;
  }

  localStorage.setItem(adminHashKey, await sha256(value));
  input.value = "";
  setStatus("Új admin key hash mentve ebben a böngészőben.");
});

document.querySelector("[data-admin-reference-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  addReferenceFromForm(event.currentTarget);
});

document.querySelector("[data-admin-reference-clear]")?.addEventListener("click", () => {
  if (!confirm("Biztosan törlöd az összes helyben feltöltött referencia PDF-et?")) return;
  localReferences = [];
  saveReferences();
  renderReferenceList();
  setStatus("Helyi referencia PDF-ek törölve.");
});

function initializeAdmin() {
  if (isAdminInitialized) return;
  isAdminInitialized = true;
  editorContent = clone(window.ValidPlanTranslations || {});
  adminSiteSettings = getStoredSettings();
  localReferences = getStoredReferences();
  syncSettingsControls();
  renderReferenceList();
  // A szerkesztő csak a saját gépen (localhost / file://) fut, ezért ott nem kér jelszót.
  if (isLocalAdmin || sessionStorage.getItem(adminSessionKey) === "true") unlockAdmin();
}

(window.ValidPlanContentReady || Promise.resolve()).finally(initializeAdmin);
