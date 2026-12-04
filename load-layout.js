/* ===== MOTOR CENTRAL BILINGÜE (ES | EN) + CARGA ESTABLE DEL LAYOUT GLOBAL ===== */
(function () {
  const LANG_STORAGE_KEY = "rpmiracle_lang";

  function readSavedLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === "en" ? "en" : "es";
    } catch (e) {
      return "es";
    }
  }

  let currentLang = readSavedLang();

  // 1. Estilos críticos de layout + regla global [data-only-lang] inyectados una sola vez
  if (!document.getElementById("rpm-critical-layout")) {
    const criticalLayoutStyle = document.createElement("style");
    criticalLayoutStyle.id = "rpm-critical-layout";
    criticalLayoutStyle.textContent = `
      html {
        background: #050814;
      }

      body {
        width: 100%;
        overflow-x: hidden;
        margin: 0;
        padding: 128px 0 0 0;
        background: #050814;
        font-family: 'Plus Jakarta Sans', Arial, Helvetica, sans-serif;
        visibility: hidden;
      }

      #siteHeader {
        min-height: 0;
        height: 0;
      }

      #siteFooter {
        min-height: 1px;
      }

      @media (max-width: 1080px) {
        body {
          padding-top: 114px;
        }
      }

      html[data-lang="en"] [data-only-lang="es"],
      html[data-lang="es"] [data-only-lang="en"],
      html:not([data-lang]) [data-only-lang="en"] {
        display: none !important;
      }
    `;
    document.head.appendChild(criticalLayoutStyle);
  }

  function syncRootLangAttrs(lang) {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    if (document.body) {
      document.body.setAttribute("data-lang", lang);
    }
  }

  syncRootLangAttrs(currentLang);

  function querySelfAndDescendants(root, selector) {
    if (!root || !root.querySelectorAll) return [];
    const list = Array.from(root.querySelectorAll(selector));
    if (root.nodeType === 1 && root.matches && root.matches(selector)) {
      list.unshift(root);
    }
    return list;
  }

  // 2. API Global de Idioma
  window.getSiteLang = function () {
    return currentLang;
  };

  // Utilidad global Nivel 2: alternancia instantánea en 0 ms guardando español original
  window.setPar = function (el, valEn, isEn) {
    if (!el) return;
    if (typeof el.dataset.esOrig === "undefined") {
      el.dataset.esOrig = el.innerHTML;
    }
    el.innerHTML = isEn ? valEn : el.dataset.esOrig;
  };

  // Utilidad global anti-fugas para listeners de vistas SPA (Regla 2)
  window.registerViewLangListener = function (rootEl, renderFn) {
    if (typeof window.__vistaActivaLangListener === "function") {
      window.removeEventListener("rpmiracle:langchange", window.__vistaActivaLangListener);
      window.__vistaActivaLangListener = null;
    }
    if (typeof renderFn !== "function") return;

    const handler = function (e) {
      if (rootEl && !document.body.contains(rootEl)) {
        window.removeEventListener("rpmiracle:langchange", handler);
        if (window.__vistaActivaLangListener === handler) {
          window.__vistaActivaLangListener = null;
        }
        return;
      }
      const lang = (e && e.detail && e.detail.lang) ? e.detail.lang : window.getSiteLang();
      renderFn(lang);
    };

    window.__vistaActivaLangListener = handler;
    window.addEventListener("rpmiracle:langchange", handler);
    renderFn(currentLang);
  };

  window.syncSpaDocumentTitle = function (scope) {
    const isEn = currentLang === "en";
    const container = scope || document.getElementById("spa-content");
    const titleNode = container && container.querySelector ? container.querySelector("[data-spa-title]") : null;

    if (titleNode) {
      const bilingualTitle = titleNode.getAttribute(isEn ? "data-en" : "data-es");
      if (bilingualTitle && bilingualTitle.trim()) {
        document.title = bilingualTitle.trim();
        return;
      }
      if (titleNode.textContent && titleNode.textContent.trim()) {
        document.title = titleNode.textContent.trim();
        return;
      }
    }

    const h1Node = container && container.querySelector ? container.querySelector("h1") : null;
    if (h1Node && h1Node.textContent && h1Node.textContent.trim()) {
      document.title = h1Node.textContent.trim() + " | RP Miracle";
      return;
    }

    document.title = isEn
      ? "RP Miracle | Cook with Authority and Excellence"
      : "RP Miracle | Cocina con Autoridad y Excelencia";
  };

  window.applySiteTranslations = function (rootNode) {
    const scope = rootNode || document;
    const lang = currentLang;
    const isEn = lang === "en";

    syncRootLangAttrs(lang);

    // 1) [data-es][data-en] -> textContent
    querySelfAndDescendants(scope, "[data-es][data-en]").forEach(function (el) {
      const val = el.getAttribute(isEn ? "data-en" : "data-es");
      if (val !== null) el.textContent = val;
    });

    // 2) [data-html-es][data-html-en] -> innerHTML
    querySelfAndDescendants(scope, "[data-html-es][data-html-en]").forEach(function (el) {
      const val = el.getAttribute(isEn ? "data-html-en" : "data-html-es");
      if (val !== null) el.innerHTML = val;
    });

    // 3) [data-placeholder-es][data-placeholder-en] -> placeholder
    querySelfAndDescendants(scope, "[data-placeholder-es][data-placeholder-en]").forEach(function (el) {
      const val = el.getAttribute(isEn ? "data-placeholder-en" : "data-placeholder-es");
      if (val !== null) el.setAttribute("placeholder", val);
    });

    // 4) [data-aria-es][data-aria-en] -> aria-label
    querySelfAndDescendants(scope, "[data-aria-es][data-aria-en]").forEach(function (el) {
      const val = el.getAttribute(isEn ? "data-aria-en" : "data-aria-es");
      if (val !== null) el.setAttribute("aria-label", val);
    });

    // 5) [data-title-es][data-title-en] -> title
    querySelfAndDescendants(scope, "[data-title-es][data-title-en]").forEach(function (el) {
      const val = el.getAttribute(isEn ? "data-title-en" : "data-title-es");
      if (val !== null) el.setAttribute("title", val);
    });

    // 6) [data-href-es][data-href-en] -> href
    querySelfAndDescendants(scope, "[data-href-es][data-href-en]").forEach(function (el) {
      const val = el.getAttribute(isEn ? "data-href-en" : "data-href-es");
      if (val !== null) el.setAttribute("href", val);
    });

    // 7) [data-alt-es][data-alt-en] -> alt en imágenes
    querySelfAndDescendants(scope, "[data-alt-es][data-alt-en]").forEach(function (el) {
      const val = el.getAttribute(isEn ? "data-alt-en" : "data-alt-es");
      if (val !== null) el.setAttribute("alt", val);
    });

    // Sincronizar todos los botones del conmutador ES | EN
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      const isActive = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  };

  window.setSiteLang = function (lang) {
    const nextLang = lang === "en" ? "en" : "es";
    currentLang = nextLang;

    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch (e) {}

    window.applySiteTranslations(document);
    window.syncSpaDocumentTitle();

    window.dispatchEvent(
      new CustomEvent("rpmiracle:langchange", {
        detail: { lang: nextLang }
      })
    );
  };

  // Delegación global de clics para cualquier botón [data-set-lang="es" | "en"]
  document.addEventListener("click", function (e) {
    const target = e.target && e.target.nodeType === 1 ? e.target : (e.target ? e.target.parentElement : null);
    if (!target) return;
    const langBtn = target.closest("[data-set-lang]");
    if (!langBtn) return;

    e.preventDefault();
    const chosen = langBtn.getAttribute("data-set-lang");
    if (chosen === "es" || chosen === "en") {
      window.setSiteLang(chosen);
    }
  });
})();

document.addEventListener("DOMContentLoaded", function () {
  if (document.body) {
    document.body.setAttribute("data-lang", window.getSiteLang());
  }

  function stabilizeInteractiveElements(scope) {
    if (!scope) return;

    const interactive = scope.querySelectorAll(
      'a, button, [role="button"], .rpm-link, .rpm-btn, .rpm-burger, .rpm-dropdown-menu a'
    );

    interactive.forEach(function (el) {
      el.setAttribute("draggable", "false");

      el.addEventListener("mouseup", function () {
        this.blur();
      });
    });
  }

  const headerContainer = document.getElementById("siteHeader");
  const footerContainer = document.getElementById("siteFooter");

  // Respaldo de seguridad por si la red tarda demasiado
  const safetyReveal = setTimeout(function () {
    window.applySiteTranslations(document);
    document.body.style.visibility = "visible";
  }, 1800);

  const loadHeader = headerContainer
    ? fetch("header.html?v=4.0")
        .then(function (response) {
          return response.text();
        })
        .then(function (data) {
          const temp = document.createElement("div");
          temp.innerHTML = data;

          // Mover hojas <style> al <head> antes de inyectar
          temp.querySelectorAll("style").forEach(function (style) {
            document.head.appendChild(style.cloneNode(true));
            style.remove();
          });

          // Extraer scripts para ejecutarlos limpiamente
          const scripts = Array.from(temp.querySelectorAll("script"));
          scripts.forEach(function (s) {
            s.remove();
          });

          headerContainer.innerHTML = temp.innerHTML;

          scripts.forEach(function (script) {
            const newScript = document.createElement("script");
            if (script.src) {
              newScript.src = script.src;
            } else {
              newScript.textContent = script.textContent;
            }
            document.body.appendChild(newScript);
          });

          stabilizeInteractiveElements(headerContainer);
          window.applySiteTranslations(headerContainer);
        })
        .catch(function (error) {
          console.error("ERROR cargando header:", error);
        })
    : Promise.resolve();

  const loadFooter = footerContainer
    ? fetch("footer.html?v=4.0")
        .then(function (response) {
          return response.text();
        })
        .then(function (data) {
          footerContainer.innerHTML = data;
          stabilizeInteractiveElements(footerContainer);
          window.applySiteTranslations(footerContainer);
        })
        .catch(function (error) {
          console.error("ERROR cargando footer:", error);
        })
    : Promise.resolve();

  Promise.all([loadHeader, loadFooter]).finally(function () {
    clearTimeout(safetyReveal);
    window.applySiteTranslations(document);
    window.syncSpaDocumentTitle();
    document.body.style.visibility = "visible";
  });
});