// Descarga de la app de Bel (4-dic-26).
// - [data-app="donde"]: botón que en el móvil abre su tienda y en el ordenador muestra el QR.
// - <div class="app-get" data-where="donde">: bloque con QR (ordenador) y botón de tienda (móvil).
// Cada clic se mide en PostHog como "app_click" con el sitio de la web desde el que llega.
// Va después de bel.js y antes de i18n.js, para que sus textos también se traduzcan.
(function () {
  var IOS = 'https://apps.apple.com/app/id1531497001';
  var ANDROID = 'https://play.google.com/store/apps/details?id=community.bel.app';
  var WEB = 'https://bel.expo.app/intro';
  var QR = 'img/app-qr.svg';

  var ua = navigator.userAgent || '';
  var os = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios'
    : /Android/.test(ua) ? 'android' : 'desktop';

  function store(s, where) {
    return s === 'ios' ? IOS
      : ANDROID + '&referrer=' + encodeURIComponent('utm_source=bel_web&utm_medium=web&utm_campaign=' + where);
  }
  function track(where, s) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'app_click', where: where, store: s });
      if (window.posthog && window.posthog.capture) window.posthog.capture('app_click', { where: where, store: s, os: os });
    } catch (e) {}
  }

  var css = document.createElement('style');
  css.textContent = [
    '.app-pills{display:flex;flex-wrap:wrap;gap:10px}',
    '.app-pill{display:inline-flex;align-items:center;gap:10px;height:52px;padding:0 18px 0 14px;border-radius:16px;background:var(--navy,#143949);color:var(--white,#fff)!important;text-decoration:none!important;line-height:1.1;border:2px solid var(--navy,#143949)}',
    '.app-pill:hover{background:#1f4f63}',
    '.app-pill svg{width:24px;height:24px;flex:none;fill:currentColor}',
    '.app-pill span{display:grid;text-align:left}',
    '.app-pill small{font-size:11px;font-weight:400;opacity:.85}',
    '.app-pill b{font-size:17px;font-weight:700}',
    '.app-get{display:flex;align-items:center;gap:18px;flex-wrap:wrap}',
    '.app-get .ag-qr{width:112px;height:112px;padding:8px;background:#fff;border-radius:16px;border:1.5px solid var(--line,#DCD5C9);flex:none}',
    '.app-get .ag-side{display:grid;gap:10px}',
    '.app-get .ag-cap{font-size:15px;max-width:200px;line-height:1.35}',
    '.app-get .ag-web{font-size:14px;color:inherit;text-decoration:underline}',
    '.app-get.on-dark .app-pill{background:var(--white,#fff);color:var(--navy,#143949)!important;border-color:var(--white,#fff)}',
    '.app-get.on-dark .app-pill:hover{background:var(--beige,#F7F3EC)}',
    '.app-get.on-dark .ag-qr{border-color:transparent}',
    '.f-ok .app-get{margin-top:8px}',
    // fila del footer
    '.foot-app{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;margin-top:48px;padding:24px 28px;border-radius:24px;background:rgba(255,255,255,.08)}',
    '.foot-app h4{margin:0 0 4px!important}',
    '.foot-app p{margin:0!important;max-width:420px!important}',
    // ventana con el QR (ordenador)
    '#appModal{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(20,57,73,.55)}',
    '#appModal.open{display:flex}',
    '#appModal .am-box{position:relative;background:#fff;color:var(--navy,#143949);border-radius:32px;padding:36px;max-width:440px;width:100%;display:grid;gap:14px;justify-items:center;text-align:center;box-shadow:8px 8px 0 var(--navy,#143949)}',
    '#appModal h3{font-size:26px;line-height:1.15;margin:0}',
    '#appModal p{margin:0;font-size:16px}',
    '#appModal .ag-qr{width:200px;height:200px;padding:10px;border-radius:20px;border:1.5px solid var(--line,#DCD5C9)}',
    '#appModal .am-x{position:absolute;top:14px;right:14px;width:40px;height:40px;border-radius:20px;border:0;background:var(--beige,#F7F3EC);color:var(--navy,#143949);font-size:22px;line-height:40px;cursor:pointer}',
    '#appModal .app-pills{justify-content:center}',
    '#appModal .ag-web{font-size:15px;color:var(--navy,#143949)}'
  ].join('\n');
  document.head.appendChild(css);

  var ICON = {
    ios: '<svg viewBox="0 0 24 24"><path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm0 2v16h10V4Zm4 13h2v1.5h-2Z"/></svg>',
    android: '<svg viewBox="0 0 24 24"><path d="M5 3.2v17.6c0 .8.9 1.3 1.6.9l15-8.8c.7-.4.7-1.4 0-1.8l-15-8.8C5.9 1.9 5 2.4 5 3.2Z"/></svg>'
  };
  function pill(s) {
    return '<a class="app-pill" data-store="' + s + '" href="' + store(s, 'x') + '" target="_blank" rel="noopener">' + ICON[s] +
      '<span><small>Descárgala en</small><b>' + (s === 'ios' ? 'App Store' : 'Google Play') + '</b></span></a>';
  }
  function pills() {
    var list = os === 'desktop' ? ['ios', 'android'] : [os];
    return '<div class="app-pills">' + list.map(pill).join('') + '</div>';
  }
  function wire(root, where) {
    root.querySelectorAll('.app-pill').forEach(function (a) {
      a.href = store(a.dataset.store, where);
      a.addEventListener('click', function () { track(where, a.dataset.store) });
    });
  }

  // Bloques .app-get
  document.querySelectorAll('.app-get').forEach(function (el) {
    var where = el.dataset.where || 'web';
    var h = '';
    if (os === 'desktop') h += '<img class="ag-qr" src="' + QR + '" alt="Código QR para descargar la app de Bel" width="112" height="112">';
    // Ordenador: solo el QR. Móvil: solo el botón de su tienda.
    h += os === 'desktop' ? '<span class="ag-cap">Escanéalo con la cámara del móvil para descargar la app.</span>' : pills();
    el.insertAdjacentHTML('beforeend', h);
    wire(el, where);
  });

  // Ventana con el QR para los botones [data-app] en el ordenador
  var modal = document.createElement('div');
  modal.id = 'appModal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = '<div class="am-box"><button class="am-x" type="button" aria-label="Cerrar">×</button>' +
    '<h3 class="roc">Descarga la app de Bel</h3><p>Escanea el código con la cámara del móvil.</p>' +
    '<img class="ag-qr" src="' + QR + '" alt="Código QR para descargar la app de Bel" width="200" height="200">' +
    '<p>Gratis. Tu hijo y tú, cada uno con su cuenta.</p>' +
    '<a class="ag-web" href="' + WEB + '" target="_blank" rel="noopener">O empieza ahora en el navegador</a></div>';
  document.body.appendChild(modal);
  var modalWhere = 'web';
  function close() { modal.classList.remove('open') }
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.am-x')) close() });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close() });
  modal.querySelectorAll('.app-pill').forEach(function (a) {
    a.addEventListener('click', function () { a.href = store(a.dataset.store, modalWhere); track(modalWhere, a.dataset.store) });
  });
  modal.querySelector('.ag-web').addEventListener('click', function () { track(modalWhere, 'web') });

  document.querySelectorAll('[data-app]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var where = b.dataset.app || 'web';
      e.preventDefault();
      if (os === 'desktop') { modalWhere = where; track(where, 'qr'); modal.classList.add('open'); return; }
      track(where, os);
      location.href = store(os, where);
    });
  });
})();
