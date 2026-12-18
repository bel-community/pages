// Botón flotante del móvil: copia el botón naranja de la barra (que en el móvil no entra) y lo deja siempre a mano.
// Aparece cuando el botón del hero sale de pantalla. Se esconde si ya se ve otro botón naranja o el formulario,
// con el menú, el aviso de cookies o una ventana abiertos, en el footer y después de enviar el formulario.
(function () {
  var src = document.querySelector('.bar .acts .btn-primary');
  if (!src || !('IntersectionObserver' in window)) return;
  var css = document.createElement('style');
  css.textContent = [
    '.cta-float{display:none}',
    '@media (max-width:760px){',
    '  .cta-float{display:flex;position:fixed;left:16px;right:16px;bottom:10px;z-index:29;padding:0 12px;transform:translateY(90px);visibility:hidden;transition:transform .25s ease,visibility 0s .25s}',
    '  .cta-float.show{transform:none;visibility:visible;transition:transform .25s ease}',
    '  .cta-float.con-app{right:70px}',
    '  .p-gps{display:none}',
    '}',
    '@media (max-width:370px){.cta-float{font-size:15px}}',
    '@media (max-width:760px) and (prefers-reduced-motion:reduce){.cta-float,.cta-float.show{transition:none}}'
  ].join('\n');
  document.head.appendChild(css);

  var b = src.cloneNode(true);
  b.className = 'btn btn-primary cta-float';
  document.body.appendChild(b);

  var form = document.querySelector(src.getAttribute('href') + ' form');
  // va directo al formulario: en el móvil, la sección empieza bastante antes
  if (form) b.addEventListener('click', function (e) {
    e.preventDefault();
    var calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 84, behavior: calm ? 'auto' : 'smooth' });
  });
  var menu = document.querySelector('.menu'), modal = document.querySelector('.cs-modal');
  var seen = new Set(), watched = [].slice.call(document.querySelectorAll('section .btn-primary'));
  if (form) watched.push(form);
  var foot = document.querySelector('footer');
  if (foot) watched.push(foot);

  function shown(el) { return !!el && el.getClientRects().length > 0; }
  function upd() {
    var busy = shown(menu) || shown(modal) || shown(document.getElementById('iubenda-cs-banner'));
    var sent = form && form.classList.contains('sent');
    b.classList.toggle('show', ready && !seen.size && !busy && !sent);
    // al lado de la galleta de cookies, sin taparla
    var g = document.querySelector('.iubenda-cs-preferences-link[data-tp-float]');
    b.style.left = shown(g) ? Math.round(g.getBoundingClientRect().right) + 8 + 'px' : '';
    b.classList.toggle('con-app', !!document.querySelector('.app-float'));
  }
  var ready = false;
  // los márgenes descuentan la barra de arriba y el lugar del propio botón
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
    ready = true; upd();
  }, { rootMargin: '-68px 0px -66px 0px' });
  watched.forEach(function (el) { io.observe(el); });

  var mo = new MutationObserver(upd);
  [menu, modal, form].forEach(function (el) { if (el) mo.observe(el, { attributes: true, attributeFilter: ['class', 'hidden', 'style'] }); });
  window.addEventListener('scroll', upd, { passive: true });
})();
