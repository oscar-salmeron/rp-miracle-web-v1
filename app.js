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

    '/juegos_servir': 'juegos_servir.html',
    '/cafe_te_chocolate': 'cafe_te_chocolate.html',
    '/miscelaneo': 'miscelaneo.html',
    '/almacenamiento': 'almacenamiento.html'
  };

  const realPages = {};
  let isNavigating = false;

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
      container.innerHTML = '<div style="padding:110px 20px; text-align:center; color:#f8f6f0;"><h2>Página no encontrada</h2><p style="color:#b6c0d4;">La ruta solicitada no está disponible.</p><a href="/" style="color:#d4af37; font-weight:700;">Volver al inicio</a></div>';
      return;
    }

    if (isNavigating) return;
    isNavigating = true;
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

      container.innerHTML = temp.innerHTML;

      // === ACTUALIZACIÓN DINÁMICA DEL TÍTULO DE PESTAÑA ===
      const titleNode = container.querySelector('[data-spa-title]');
      const h1Node = container.querySelector('h1');
      if (titleNode && titleNode.textContent.trim()) {
        document.title = titleNode.textContent.trim();
      } else if (h1Node && h1Node.textContent.trim()) {
        document.title = h1Node.textContent.trim() + ' | RP Miracle';
      } else {
        document.title = 'RP Miracle | Cocina con Autoridad y Excelencia';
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
      console.error('Error cargando ruta SPA:', cleanPath, error);
      container.innerHTML = '<div style="padding:110px 20px; text-align:center; color:#f8f6f0;"><h2>Página no encontrada</h2><p style="color:#b6c0d4;">Intenta recargar el sitio web.</p><a href="/" style="color:#d4af37; font-weight:700;">Volver al inicio</a></div>';
    } finally {
      container.classList.remove('rp-route-loading');
      setTimeout(() => {
        isNavigating = false;
      }, 60);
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

})();