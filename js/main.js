/* ==========================================================================
   ValidPlan – OLDALLOGIKA
   Intro, nyelvváltás, menü, tartalom-felülírás (content-overrides.json),
   feltöltött referenciák, kapcsolatfelvételi űrlap, megjelenési animációk.
   Betöltési sorrend a HTML-ben: translations.js -> bridge-viewer.js -> main.js
   ========================================================================== */
const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const cursorGlow = document.querySelector(".cursor-glow");
const introLoader = document.querySelector(".intro-loader");
const introRedirect = document.body.dataset.introRedirect;
const shouldEnterIntro = document.body.dataset.introEntry === "true";
const revealItems = document.querySelectorAll(".reveal");
const languageButtons = document.querySelectorAll("[data-lang]");
const introSeenKey = "validplan-intro-seen";
const contentOverrideKey = "validplan-content-overrides";
const settingsOverrideKey = "validplan-site-settings";
const languageStorageKey = "validplan-language";
const referenceStorageKey = "validplan-local-references";
const remoteContentPath = "content-overrides.json";
let siteSettings = { defaultLanguage: "hu" };
let remoteReferences = [];
let serverManagedContent = false;

function finishIntro() {
  document.body.classList.remove("is-intro-running");
  introLoader?.remove();
}

if (shouldEnterIntro && !introLoader && sessionStorage.getItem(introSeenKey) !== "true") {
  sessionStorage.setItem(introSeenKey, "true");
  window.location.replace("intro.html");
}

if (introLoader) {
  document.body.classList.add("is-intro-running");
  const introDuration = Number(document.body.dataset.introDuration || 4700);
  const introExitDelay = Math.max(introDuration - 300, 0);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finishIntro();
    if (introRedirect) {
      sessionStorage.setItem(introSeenKey, "true");
      window.setTimeout(() => window.location.replace(introRedirect), 120);
    }
  } else {
    window.setTimeout(finishIntro, introRedirect ? introDuration : introExitDelay);
    if (introRedirect) {
      sessionStorage.setItem(introSeenKey, "true");
      window.setTimeout(() => window.location.replace(introRedirect), introDuration);
    }
  }
}


function mergeContent(target, source) {
  Object.keys(source || {}).forEach((key) => {
    if (["__proto__", "constructor", "prototype"].includes(key)) return;
    if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
      if (!target[key] || typeof target[key] !== "object") target[key] = {};
      mergeContent(target[key], source[key]);
      return;
    }
    target[key] = source[key];
  });
  return target;
}

function applySettings(settings) {
  const defaultLanguage = settings?.defaultLanguage;
  if (translations[defaultLanguage]) siteSettings.defaultLanguage = defaultLanguage;
}

function normalizeReferenceList(references) {
  if (!Array.isArray(references)) return [];
  return references
    .filter((reference) => reference && typeof reference === "object")
    .map((reference) => ({
      id: String(reference.id || `ref-${Date.now()}-${Math.random().toString(16).slice(2)}`),
      title: String(reference.title || reference.fileName || "Referencia"),
      meta: String(reference.meta || "Referencia"),
      copy: String(reference.copy || ""),
      fileName: String(reference.fileName || ""),
      pdfDataUrl: String(reference.pdfDataUrl || reference.url || ""),
      url: String(reference.url || reference.pdfDataUrl || ""),
      createdAt: String(reference.createdAt || "")
    }))
    .filter((reference) => reference.pdfDataUrl || reference.url);
}

function getLocalSettings() {
  try {
    return JSON.parse(localStorage.getItem(settingsOverrideKey) || "{}");
  } catch {
    localStorage.removeItem(settingsOverrideKey);
    return {};
  }
}

try {
  const savedContent = JSON.parse(localStorage.getItem(contentOverrideKey) || "{}");
  mergeContent(translations, savedContent.content || savedContent);
  applySettings(savedContent.settings);
} catch {
  localStorage.removeItem(contentOverrideKey);
}
applySettings(getLocalSettings());

async function loadRemoteContentOverrides() {
  if (window.location.protocol === "file:") return;

  try {
    const response = await fetch(`${remoteContentPath}?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    const remoteContent = await response.json();
    serverManagedContent = remoteContent.managed === true;
    mergeContent(translations, remoteContent.content || remoteContent);
    applySettings(remoteContent.settings);
    remoteReferences = normalizeReferenceList(remoteContent.references);
    if (!serverManagedContent) applySettings(getLocalSettings());
  } catch {
    // A missing or invalid remote override file should never block the site.
  }
}

window.ValidPlanTranslations = translations;
window.ValidPlanContentOverrideKey = contentOverrideKey;
window.ValidPlanSettingsOverrideKey = settingsOverrideKey;
window.ValidPlanReferenceStorageKey = referenceStorageKey;
window.ValidPlanContentReady = loadRemoteContentOverrides();

const getTranslation = (path, lang) =>
  path.split(".").reduce((value, key) => (value ? value[key] : undefined), translations[lang]);

function setLanguage(lang) {
  const dictionary = translations[lang] ? lang : "hu";

  document.documentElement.lang = dictionary;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getTranslation(element.dataset.i18n, dictionary);
    if (typeof value === "string") element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(",").forEach((entry) => {
      const [attribute, key] = entry.split(":");
      const value = getTranslation(key, dictionary);
      if (attribute && value) element.setAttribute(attribute, value);
    });
  });

  document.title = translations[dictionary].meta.title;
  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === dictionary);
  });
  localStorage.setItem(languageStorageKey, dictionary);
}

function getRequestedLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("lang") || params.get("language");
  return translations[requested] ? requested : "";
}

function getCurrentLanguage() {
  return document.documentElement.lang || localStorage.getItem(languageStorageKey) || siteSettings.defaultLanguage || "hu";
}

function renderLocalReferences() {
  const container = document.querySelector("[data-dynamic-references]");
  if (!container) return;

  let references = [];
  try {
    references = normalizeReferenceList(JSON.parse(localStorage.getItem(referenceStorageKey) || "[]"));
  } catch {
    localStorage.removeItem(referenceStorageKey);
  }

  container.innerHTML = "";
  [...remoteReferences, ...(serverManagedContent ? [] : references)].forEach((reference) => {
    const href = reference.pdfDataUrl || reference.url;
    if (!href) return;
    const safeUrl = new URL(href, window.location.href);
    if (!["http:", "https:"].includes(safeUrl.protocol) && !href.startsWith("data:application/pdf;base64,")) return;
    const article = document.createElement("article");
    article.className = "reference-card reveal is-visible";
    article.innerHTML = `
      <a class="reference-preview reference-preview-empty" target="_blank" rel="noopener">
        <span>PDF</span>
        <strong></strong>
      </a>
      <div class="reference-copy">
        <span></span>
        <h3></h3>
        <p></p>
        <a target="_blank" rel="noopener"></a>
      </div>
    `;
    article.querySelectorAll("a").forEach((link) => { link.href = href; });
    article.querySelector(".reference-preview strong").textContent = reference.fileName || "Feltöltött referencia";
    article.querySelector(".reference-copy span").textContent = reference.meta || "Admin referencia";
    article.querySelector(".reference-copy h3").textContent = reference.title || reference.fileName || "Új referencia";
    article.querySelector(".reference-copy p").textContent = reference.copy || "Helyben feltöltött PDF referencia.";
    article.querySelector(".reference-copy a").textContent = getTranslation("references.openPdf", getCurrentLanguage()) || "PDF";
    container.append(article);
  });
}

function initializeContactForms() {
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    const status = form.querySelector("[data-contact-status]");
    const fileInput = form.querySelector("[data-contact-pdf]");
    const fileName = form.querySelector("[data-contact-file-name]");

    fileInput?.addEventListener("change", () => {
      const [file] = fileInput.files || [];
      if (fileName) fileName.textContent = file ? file.name : "";
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const pdf = fileInput?.files?.[0];
      const subject = encodeURIComponent(`ValidPlan kapcsolat - ${data.get("name") || ""}`);
      const body = encodeURIComponent(
        [
          `Név: ${data.get("name") || ""}`,
          `Ok / projekt: ${data.get("reason") || ""}`,
          `Telefon: ${data.get("phone") || ""}`,
          `E-mail: ${data.get("email") || ""}`,
          `PDF: ${pdf ? `${pdf.name} (csatolandó)` : "nincs"}`,
        ].join("\n")
      );
      window.location.href = `mailto:info@validplan.hu?subject=${subject}&body=${body}`;
      if (status) status.textContent = getTranslation("contact.status", getCurrentLanguage()) || "";
    });
  });
}

menuButton?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

const navGroups = document.querySelectorAll(".nav-group");

navGroups.forEach((group) => {
  const parent = group.querySelector(".nav-parent");
  const submenu = group.querySelector(".nav-submenu");
  if (!parent || !submenu) return;

  parent.setAttribute("role", "button");
  parent.setAttribute("aria-haspopup", "true");
  parent.setAttribute("aria-expanded", "false");

  parent.addEventListener("click", (event) => {
    event.preventDefault();
    const willOpen = !group.classList.contains("is-submenu-open");

    navGroups.forEach((item) => {
      item.classList.remove("is-submenu-open");
      item.querySelector(".nav-parent")?.setAttribute("aria-expanded", "false");
    });

    group.classList.toggle("is-submenu-open", willOpen);
    parent.setAttribute("aria-expanded", String(willOpen));
  });
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.currentTarget.classList.contains("nav-parent")) return;
    header.classList.remove("menu-open");
    navGroups.forEach((group) => {
      group.classList.remove("is-submenu-open");
      group.querySelector(".nav-parent")?.setAttribute("aria-expanded", "false");
    });
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (event) => {
  if (event.target.closest(".nav-group")) return;
  navGroups.forEach((group) => {
    group.classList.remove("is-submenu-open");
    group.querySelector(".nav-parent")?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  navGroups.forEach((group) => {
    group.classList.remove("is-submenu-open");
    group.querySelector(".nav-parent")?.setAttribute("aria-expanded", "false");
  });
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    sessionStorage.setItem(languageStorageKey, button.dataset.lang);
    setLanguage(button.dataset.lang);
  });
});

window.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
  observer.observe(item);
});

window.ValidPlanContentReady.finally(() => {
  window.ValidPlanTranslations = translations;
  setLanguage(getRequestedLanguage() || (serverManagedContent ? sessionStorage.getItem(languageStorageKey) : localStorage.getItem(languageStorageKey)) || siteSettings.defaultLanguage || "hu");
  renderLocalReferences();
  initializeContactForms();
  initializeBridgeViewer();
});
