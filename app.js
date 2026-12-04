(function () {
  const container = document.getElementById('spa-content');

  if (!container) {
    console.error('SPA ERROR: no existe #spa-content');
    return;
  }

  // MAPA MAESTRO
  const routes = {
    // === CARPETA SPA ===
    '/': 'spa/inicio.html',
    '/index': 'spa/inicio.html',
    '/inicio': 'spa/inicio.html',
    '/productos': 'spa/productos.html',
    '/servicios': 'spa/servicios.html',
    '/distribuidor': 'spa/distribuidor.html',
    '/unete': 'spa/unete.html',
    '/contacto': 'spa/contacto.html',
    '/elite-cooking-system': 'spa/elite-cooking-system.html',
    '/elite-5piezas': 'spa/elite-5piezas.html',
    '/elite-sarten-8': 'spa/elite-sarten-8.html',
    '/elite-base-magnetica': 'spa/elite-base-magnetica.html',
    '/elite-protectores': 'spa/elite-protectores.html',
    '/elite-aros-silicromaticos': 'spa/elite-aros-silicromaticos.html',
    '/elite-valvula-reditemp': 'spa/elite-valvula-reditemp.html',

    // === CARPETA RAÍZ ===
    '/aviso-legal': 'aviso-legal.html', // Movido a la raíz (el auto-reparador lo encontrará de todas formas)
    '/accesorios': 'accesorios.html', 
    '/linea-novel': 'linea-novel.html',
    '/linea-innove': 'linea-innove.html',
    '/linea-5capas': 'linea-5capas.html',
    '/linea_easy_release': 'linea_easy_release.html',
    '/electrodomesticos': 'electrodomesticos.html',
    '/cuchillos-serie-precision-3': 'cuchillos-serie-precision-3.html',
    '/sistemas-filtracion': 'sistemas-filtracion.html',

    '/producto-novel-5': 'producto-novel-5.html',
    '/producto-novel-7': 'producto-novel-7.html',
    '/producto-novel-8': 'producto-novel-8.html',
    '/producto-novel-10': 'producto-novel-10.html',
    '/producto-novel-15': 'producto-novel-15.html',
    '/producto-novel-ollas-grandes': 'producto-novel-ollas-grandes.html',
    '/producto-novel-gourmet': 'producto-novel-gourmet.html',
    '/piezas-individuales-novel': 'piezas-individuales-novel.html',

    '/innove-juego-5': 'innove-juego-5.html',
    '/innove-juego-7': 'innove-juego-7.html',
    '/innove-juego-8': 'innove-juego-8.html',
    '/innove-juego-10': 'innove-juego-10.html',
    '/innove-ollas-grandes': 'innove-ollas-grandes.html',
    '/innove-gourmet': 'innove-gourmet.html',
    '/innove-piezas': 'innove-piezas.html',

    '/5capas-5-esencial': '5capas-5-esencial.html',
    '/5capas-5-complementario': '5capas-5-complementario.html',
    '/5capas-7': '5capas-7.html',
    '/5capas-8': '5capas-8.html',
    '/5capas-10': '5capas-10.html',
    '/5capas-ollas-grandes': '5capas-ollas-grandes.html',
    '/5capas-gourmet': '5capas-gourmet.html',
    '/5capas-piezas-individuales': '5capas-piezas-individuales.html',

    '/easy_release_sartenes_6p': 'easy_release_sartenes_6p.html',
    '/easy_release_ollas_6p': 'easy_release_ollas_6p.html',

    '/power-blender-max': 'power-blender-max.html',
    '/power-blender-go': 'power-blender-go.html',
    '/extractor-de-jugo': 'extractor-de-jugo.html',
    '/cocina-de-induccion': 'cocina-de-induccion.html',

    '/cuchillos-serie-precision-3-juegos': 'cuchillos-serie-precision-3-juegos.html',
    '/cuchillos-serie-precision-3-piezas-accesorios': 'cuchillos-serie-precision-3-piezas-accesorios.html',

    '/frescapure-5500': 'frescapure-5500.html',
    '/frescapure-3500': 'frescapure-3500.html',
    '/frescaflow': 'frescaflow.html',
    '/frescapure-shower': 'frescapure-shower.html',
    '/filtracion-aire': 'filtracion-aire.html',

    '/juegos_servir': 'accesorios.html',
    '/cafe_te_chocolate': 'cafe_te_chocolate.html',
    '/miscelaneo': 'accesorios.html',
    '/almacenamiento': 'accesorios.html'
  };

  const accessorySubViewMap = {
    '/almacenamiento': 'almacenamiento',
    '/juegos_servir': 'servir',
    '/miscelaneo': 'miscelaneo'
  };

  const realPages = {};
  let routeRenderToken = 0;

  function normalizePath(p) {
    if (!p) return '/';
    let path = p.trim();
    if (path === '/#' || path === '#') return '/';
    if (path.startsWith('/#')) {
      path = '/' + path.substring(2);
    } else if (path.startsWith('#')) {
      path = '/' + path.substring(1);
    }
    path = path.split('?')[0].replace(/\.html$/i, '');
    if (path === '' || path === '/index' || path === 'index') return '/';
    if (!path.startsWith('/')) {
      path = '/' + path;
    }
    return path;
  }

  function getCurrentPath() {
    const hash = window.location.hash;
    if (hash && hash.length > 1 && hash.startsWith('#')) {
      const candidate = normalizePath(hash);
      if (routes[candidate]) return candidate;
    }
    const pathname = window.location.pathname;
    if (pathname === '/' || pathname === '/index.html') return '/';
    return normalizePath(pathname);
  }

  async function loadRoute(path, pushState = true) {
    const cleanPath = normalizePath(path);
    const file = routes[cleanPath];

    if (!file) {
      container.innerHTML =
        '<div style="padding:110px 20px; text-align:center; color:#f8f6f0;">' +
        '<h2 data-es="Página no encontrada" data-en="Page Not Found">Página no encontrada</h2>' +
        '<p style="color:#b6c0d4;" data-es="La ruta solicitada no está disponible." data-en="The requested page is not available.">La ruta solicitada no está disponible.</p>' +
        '<a href="/" style="color:#d4af37; font-weight:700;" data-es="Volver al inicio" data-en="Back to Home">Volver al inicio</a>' +
        '</div>';
      if (typeof window.applySiteTranslations === 'function') {
        window.applySiteTranslations(container);
      }
      return;
    }

    const myToken = ++routeRenderToken;
    container.classList.add('rp-route-loading');

    try {
      const timestamp = new Date().getTime();
      const cacheBuster = '?t=' + timestamp;

      let currentFile = file;
      let response = await fetch(currentFile + cacheBuster, { cache: 'no-store' });
      if (!response.ok) throw new Error('HTTP ' + response.status);

      let html = await response.text();

      // === SISTEMA AUTO-REPARADOR DE RUTAS ===
      if (html.includes('id="spa-content"')) {
        currentFile = currentFile.includes('spa/') ? currentFile.replace('spa/', '') : 'spa/' + currentFile;
        response = await fetch(currentFile + cacheBuster, { cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        html = await response.text();

        if (html.includes('id="spa-content"')) {
          throw new Error('Archivo no encontrado ni en spa/ ni en raíz.');
        }
      }

      // Evita condiciones de carrera si el usuario cambió de ruta rápidamente (Regla 3)
      if (myToken !== routeRenderToken) return;

      // === REVIVIDOR DE IMÁGENES ===
      html = html.replace(/(src="[^"]+\.(?:png|jpe?g|webp|gif|svg))"/gi, `$1?t=${timestamp}"`);

      // === LIMPIEZA DE HEADER/FOOTER RESIDUAL EN PÁGINAS DE RAÍZ ===
      const temp = document.createElement('div');
      temp.innerHTML = html;

      const headerDiv = temp.querySelector('#siteHeader');
      if (headerDiv) {
        const wrapper = headerDiv.closest('div[id^="html_"]');
        if (wrapper) wrapper.remove();
        else headerDiv.remove();
      }

      const footerDiv = temp.querySelector('#siteFooter');
      if (footerDiv) {
        const wrapper = footerDiv.closest('div[id^="html_"]');
        if (wrapper) wrapper.remove();
        else footerDiv.remove();
      }

      temp.querySelectorAll('script[src*="load-layout"]').forEach(function (s) {
        s.remove();
      });

      // Extrae scripts locales de la vista para ejecutarlos limpiamente tras inyectar HTML
      const viewScripts = Array.from(temp.querySelectorAll('script'));
      viewScripts.forEach(function (s) {
        s.remove();
      });

      // Limpia cualquier listener de idioma de la vista anterior (Regla 2)
      if (typeof window.__vistaActivaLangListener === 'function') {
        window.removeEventListener('rpmiracle:langchange', window.__vistaActivaLangListener);
        window.__vistaActivaLangListener = null;
      }

      container.innerHTML = temp.innerHTML;

      // Ejecuta los scripts internos de la vista cargada
      viewScripts.forEach(function (oldScript) {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach(function (attr) {
          newScript.setAttribute(attr.name, attr.value);
        });
        if (!oldScript.src) {
          newScript.textContent = oldScript.textContent;
        }
        container.appendChild(newScript);
      });

      // Si entró por una ruta heredada de accesorios, abre su pestaña interna
      const subTab = accessorySubViewMap[cleanPath];
      if (subTab) {
        const subBtn = container.querySelector('.rp-accnav-btn[data-go-view="' + subTab + '"]');
        if (subBtn) subBtn.click();
      }

      // Aplica traducciones declarativas y título dinámico según idioma activo
      if (typeof window.applySiteTranslations === 'function') {
        window.applySiteTranslations(container);
      }
      if (typeof window.syncSpaDocumentTitle === 'function') {
        window.syncSpaDocumentTitle(container);
      }

      if (pushState) {
        const targetUrl = cleanPath === '/' ? '/' : '/#' + cleanPath.replace(/^\//, '');
        history.pushState({}, '', targetUrl);
      }

      window.scrollTo(0, 0);

      // Notifica al Header Global para iluminar el enlace activo
      window.dispatchEvent(new CustomEvent('rpm:navigated', {
        detail: { path: cleanPath }
      }));
    } catch (error) {
      if (myToken !== routeRenderToken) return;
      console.error('Error cargando ruta SPA:', cleanPath, error);
      container.innerHTML =
        '<div style="padding:110px 20px; text-align:center; color:#f8f6f0;">' +
        '<h2 data-es="Página no encontrada" data-en="Page Not Found">Página no encontrada</h2>' +
        '<p style="color:#b6c0d4;" data-es="Intenta recargar el sitio web." data-en="Please try reloading the website.">Intenta recargar el sitio web.</p>' +
        '<a href="/" style="color:#d4af37; font-weight:700;" data-es="Volver al inicio" data-en="Back to Home">Volver al inicio</a>' +
        '</div>';
      if (typeof window.applySiteTranslations === 'function') {
        window.applySiteTranslations(container);
      }
    } finally {
      if (myToken === routeRenderToken) {
        container.classList.remove('rp-route-loading');
      }
    }
  }

  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    if (
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      link.getAttribute('target') === '_blank'
    ) {
      return;
    }

    // Manejo inteligente de anclas (#): distingue rutas SPA vs scroll interno
    if (href.startsWith('#')) {
      const hashName = href.substring(1);
      if (!hashName) {
        e.preventDefault();
        loadRoute('/');
        return;
      }

      const potentialRoute = '/' + hashName;
      if (routes[potentialRoute]) {
        e.preventDefault();
        loadRoute(potentialRoute);
        return;
      }

      const sectionEl = document.getElementById(hashName);
      if (sectionEl) {
        e.preventDefault();
        const y = sectionEl.getBoundingClientRect().top + window.scrollY - 138;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      return;
    }

    const route = normalizePath(href);

    if (realPages[route]) {
      e.preventDefault();
      window.location.href = realPages[route];
      return;
    }

    if (routes[route]) {
      e.preventDefault();
      loadRoute(route);
    }
  });

  window.addEventListener('popstate', () => {
    loadRoute(getCurrentPath(), false);
  });

  loadRoute(getCurrentPath(), false);

  // =========================================================
  // MOTOR CENTRAL DE FORMULARIOS -> info@rpmiracle.com
  // =========================================================
  const RP_WEB3FORMS_KEY = '3d39d62a-b893-441a-804c-ea60cbd7e3de';

  document.addEventListener('submit', async function (e) {
    const form = e.target.closest('form[data-rp-form]');
    if (!form) return;

    e.preventDefault();

    const seccion = (form.getAttribute('data-rp-form') || 'WEB').toUpperCase();
    const statusId = form.getAttribute('data-rp-status');
    const statusBox = statusId ? document.getElementById(statusId) : null;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

    // Filtro invisible anti-spam (honeypot)
    const botCheck = form.querySelector('input[name="botcheck"]');
    if (botCheck && botCheck.checked) {
      form.reset();
      return;
    }

    function showStatus(html, isError) {
      if (!statusBox) return;
      statusBox.innerHTML = html;
      statusBox.style.display = 'block';
      statusBox.style.borderColor = isError
        ? 'rgba(248, 113, 113, 0.55)'
        : 'rgba(212, 175, 55, 0.48)';
      statusBox.style.background = isError
        ? 'rgba(239, 68, 68, 0.12)'
        : 'rgba(212, 175, 55, 0.10)';
    }

    const isEn = typeof window.getSiteLang === 'function' && window.getSiteLang() === 'en';

    if (!RP_WEB3FORMS_KEY || RP_WEB3FORMS_KEY === 'PEGA_AQUI_TU_ACCESS_KEY') {
      showStatus(
        isEn
          ? '⚠ Delivery key is not configured in app.js. Meanwhile, you can call us at <a href="tel:+18188140397">(818) 814-0397</a>.'
          : '⚠ Falta configurar la clave de envío en app.js. Mientras tanto, puedes llamarnos al <a href="tel:+18188140397">(818) 814-0397</a>.',
        true
      );
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.72';
      submitBtn.innerHTML = isEn ? '<span>Sending request...</span>' : '<span>Enviando solicitud...</span>';
    }

    try {
      const formData = new FormData(form);
      const nombre = (formData.get('Nombre_Completo') || '').toString().trim();
      const correo = (formData.get('Correo_Electronico') || '').toString().trim();

      const payload = {
        access_key: RP_WEB3FORMS_KEY,
        from_name: 'RP Miracle Web — ' + seccion,
        subject: '[RP MIRACLE | ' + seccion + '] ' + (nombre ? 'Solicitud de ' + nombre : 'Nueva consulta web'),
        Idioma_Cliente: isEn ? 'English (EN)' : 'Español (ES)',
        Seccion_Origen: seccion
      };

      if (correo && correo.includes('@')) {
        payload.replyto = correo;
      }

      formData.forEach(function (value, key) {
        if (key === 'botcheck') return;
        const cleanVal = value.toString().trim();
        if (cleanVal !== '') {
          payload[key] = cleanVal;
        }
      });

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        const nowEn = typeof window.getSiteLang === 'function' && window.getSiteLang() === 'en';
        showStatus(
          nowEn
            ? '✦ <strong>Message sent successfully!</strong> We have received your request from the <strong>' +
              seccion +
              '</strong> section. An RP Miracle advisor will contact you shortly.'
            : '✦ <strong>¡Mensaje enviado con éxito!</strong> Hemos recibido tu solicitud desde la sección <strong>' +
              seccion +
              '</strong>. Un asesor de RP Miracle se pondrá en contacto contigo a la brevedad.',
          false
        );
        form.reset();
      } else {
        throw new Error(result.message || 'No se pudo completar el envío.');
      }
    } catch (error) {
      console.error('Error enviando formulario RP Miracle:', error);
      const nowEn = typeof window.getSiteLang === 'function' && window.getSiteLang() === 'en';
      showStatus(
        nowEn
          ? 'We could not send your message right now. Please try again or call us directly at <a href="tel:+18188140397">(818) 814-0397</a>.'
          : 'No pudimos enviar tu mensaje en este momento. Por favor intenta nuevamente o llámanos directamente al <a href="tel:+18188140397">(818) 814-0397</a>.',
        true
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '';
        submitBtn.innerHTML = originalBtnHTML;
        if (typeof window.applySiteTranslations === 'function') {
          window.applySiteTranslations(submitBtn);
        }
      }
    }
  });

})();