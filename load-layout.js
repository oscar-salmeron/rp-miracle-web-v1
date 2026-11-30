/* ===== CARGA ESTABLE DEL LAYOUT GLOBAL SIN BRINCO VISUAL ===== */
(function () {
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
  `;
  document.head.appendChild(criticalLayoutStyle);
})();

document.addEventListener("DOMContentLoaded", function () {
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
    document.body.style.visibility = "visible";
  }, 1800);

  const loadHeader = headerContainer
    ? fetch("header.html?v=3.0")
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
        })
        .catch(function (error) {
          console.error("ERROR cargando header:", error);
        })
    : Promise.resolve();

  const loadFooter = footerContainer
    ? fetch("footer.html?v=3.0")
        .then(function (response) {
          return response.text();
        })
        .then(function (data) {
          footerContainer.innerHTML = data;
          stabilizeInteractiveElements(footerContainer);
        })
        .catch(function (error) {
          console.error("ERROR cargando footer:", error);
        })
    : Promise.resolve();

  Promise.all([loadHeader, loadFooter]).finally(function () {
    clearTimeout(safetyReveal);
    document.body.style.visibility = "visible";
  });
});