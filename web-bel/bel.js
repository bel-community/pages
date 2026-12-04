// Cookies, medición y formularios de www.bel.community.
// Va en cada página con <script src="bel.js"></script>, antes de los demás scripts.
(function () {
  var FAMILIES_HOME = 'https://app.belcommunity.com/landing';
  var isLive = location.hostname === 'www.bel.community';
  // Se lee apenas carga la página: de acá sale de qué campaña vino la visita.
  var visit = new URLSearchParams(location.search);

  // ---------- Familias: la campaña sigue con la visita ----------
  if (location.search) {
    document.querySelectorAll('a[href="' + FAMILIES_HOME + '"]').forEach(function (a) {
      a.href = FAMILIES_HOME + location.search;
    });
  }

  // ---------- Medición: arranca recién cuando la persona acepta las cookies ----------
  function loadScript(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  var measuring = false;
  function startMeasurement() {
    if (measuring || !isLive) return;
    measuring = true;

    // Google Tag Manager
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    loadScript('https://www.googletagmanager.com/gtm.js?id=GTM-WH8T8XK');

    // PostHog
    var ph = (window.posthog = window.posthog || []);
    ph.__SV = 1;
    ph._i = [['phc_u8jhVXGTcK06Lu49U8prCwFEr7LvLkSn4WPvU1MMjLD', {
      api_host: '/ingest',
      ui_host: 'https://eu.posthog.com',
      defaults: '2025-05-24',
      disable_surveys: true,
    }, 'posthog']];
    loadScript('/ingest/static/array.js');
  }

  var advertising = false;
  function startMetaPixel() {
    if (advertising || !isLive) return;
    advertising = true;

    var fbq = (window.fbq = function () {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    });
    window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    loadScript('https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '221347133043757');
    fbq('track', 'PageView');
  }

  function trackLead(formName) {
    if (advertising) window.fbq('track', 'Lead', { content_name: formName });
    if (!measuring) return;
    window.dataLayer.push({ event: 'web_form_sent', form: formName });
    if (window.posthog.capture) window.posthog.capture('web_form_sent', { form: formName });
  }

  // ---------- Aviso de cookies (Iubenda) ----------
  // Finalidades de Iubenda. Meta exige la de marketing: con la de medición sola, Iubenda lo bloquea.
  var MEASUREMENT = 4;
  var MARKETING = 5;
  function styleCookieBanner() {
    var b = document.getElementById('iubenda-cs-banner');
    if (!b) return;
    var set = function (sel, prop, val) {
      b.querySelectorAll(sel).forEach(function (el) { el.style.setProperty(prop, val, 'important'); });
    };
    set('.iubenda-cs-content', 'background-color', '#FFFFFF');
    set('.iubenda-cs-content', 'color', '#143949');
    set('.iubenda-cs-opt-group', 'color', '#143949');
    set('*', 'font-family', '"Apercu", system-ui, sans-serif');
    set('.iubenda-cs-accept-btn, .iubenda-cs-reject-btn', 'background-color', '#143949');
    set('.iubenda-cs-accept-btn, .iubenda-cs-reject-btn', 'color', '#FFFFFF');
    set('.iubenda-cs-customize-btn', 'background-color', '#F7F3EC');
    set('.iubenda-cs-customize-btn', 'color', '#143949');
  }
  window._iub = window._iub || [];
  window._iub.csConfiguration = {
    purposes: '1, 4, 5',
    floatingPreferencesButtonDisplay: 'anchored-bottom-left', // arriba a la derecha tapa el menú en el celular
    banner: { position: 'float-bottom-left' },
    callback: {
      onBannerShown: styleCookieBanner,
      onPreferenceExpressedOrNotNeeded: function (preference) {
        var accepts = function (purpose) {
          return !preference || (preference.purposes ? preference.purposes[purpose] : preference.consent);
        };
        if (accepts(MEASUREMENT)) startMeasurement();
        if (accepts(MARKETING)) startMetaPixel();
      },
    },
  };
  // Aviso de cookies con la marca de Bel: blanco, azul oscuro y Apercu. Aceptar y Rechazar iguales (lo pide la AEPD).
  var iubCss = document.createElement('style');
  iubCss.textContent =
    'html body #iubenda-cs-banner .iubenda-cs-container{border-radius:24px!important;box-shadow:0 12px 40px rgba(20,57,73,.18)!important;border:1.5px solid #DCD5C9!important;overflow:hidden}' +
    'html body #iubenda-cs-banner .iubenda-cs-content{border-radius:24px!important}' +
    'html body #iubenda-cs-banner .iub-p{line-height:1.45!important}' +
    'html body #iubenda-cs-banner a{color:#143949!important;text-decoration:underline!important;text-underline-offset:3px}' +
    'html body #iubenda-cs-banner strong{font-weight:700!important}' +
    'html body #iubenda-cs-banner .iubenda-cs-opt-group button{border-radius:24px!important;font-weight:700!important;font-size:15px!important;min-height:44px!important;padding:0 20px!important}' +
    'html body #iubenda-cs-banner .iubenda-cs-customize-btn{border:1.5px solid #143949!important}' +
    // Botón flotante de preferencias: círculo azul oscuro con una galleta (icono Lucide), como el resto de la web
    'html body button.iubenda-tp-btn.iubenda-tp-btn.iubenda-cs-preferences-link[data-tp-float][data-tp-float]{width:44px!important;height:44px!important;min-width:0!important;border-radius:50%!important;left:16px!important;bottom:16px!important;' +
    'background:#143949 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5%27/%3E%3Cpath d=%27M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01%27/%3E%3C/svg%3E") center/22px 22px no-repeat!important;box-shadow:0 6px 18px rgba(20,57,73,.25)!important;border:0!important}' +
    'html body button.iubenda-tp-btn.iubenda-tp-btn.iubenda-cs-preferences-link[data-tp-float][data-tp-float]:hover{background-color:#1f4f63!important}' +
    // Panel de preferencias (se abre desde el botón de la galleta o desde "Saber más"): misma marca
    'html body #iubenda-iframe #iubenda-iframe-popup,html body #iubenda-iframe #iubenda-iframe-popup *{font-family:"Apercu",system-ui,sans-serif!important;color:#143949}' +
    'html body #iubenda-iframe #iubenda-iframe-popup{border-radius:24px!important;overflow:hidden!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup #purposes-container{border-radius:24px 24px 0 0!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup .purposes-header-title,html body #iubenda-iframe #iubenda-iframe-popup h1,html body #iubenda-iframe #iubenda-iframe-popup h2,html body #iubenda-iframe #iubenda-iframe-popup h3{color:#143949!important;font-weight:700!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup a{color:#143949!important;text-decoration:underline!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup .iub-btn{border-radius:24px!important;font-weight:700!important;background-color:#F7F3EC!important;color:#143949!important;border:1.5px solid #143949!important;box-shadow:none!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup .iub-btn *{color:#143949!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup .iub-btn-back{border-radius:50%!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup #iubFooterBtn{background:#143949!important;color:#fff!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup #iubFooterBtn{border-radius:28px!important;font-weight:700!important;border:0!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup .purposes-item-title-btn{color:#143949!important}' +
    'html body #iubenda-iframe #iubenda-iframe-popup input.style1:checked{background-color:#143949!important;border-color:#143949!important}' +
    '@media (max-width:640px){html body #iubenda-cs-banner .iub-p{font-size:13px!important}}';
  document.head.appendChild(iubCss);
  loadScript('https://embeds.iubenda.com/widgets/cafd6903-e066-4c1b-b291-021ac3d0add2.js');

  // ---------- Formularios ----------
  // Todo <form data-form="Nombre" data-slack="#canal"> se guarda y avisa en ese canal. Cómo crear uno: CLAUDE.md.
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.noValidate = true;
    // Cada opción se guarda en español aunque la página se vea en otro idioma.
    form.querySelectorAll('option:not([value])').forEach(function (o) { o.value = o.textContent; });

    // Trampa para bots: un campo que las personas no ven.
    var trap = document.createElement('input');
    trap.name = 'website';
    trap.tabIndex = -1;
    trap.autocomplete = 'off';
    trap.setAttribute('aria-hidden', 'true');
    trap.style.cssText = 'position:absolute;left:-9999px';
    form.appendChild(trap);

    var button = form.querySelector('[type=submit]');
    function show(selector, visible) {
      var el = form.querySelector(selector);
      if (el) el.hidden = !visible;
    }

    function isValid(el) {
      if (el.type === 'checkbox') return el.checked;
      if (el.type === 'radio') return Boolean(form.querySelector('[name="' + el.name + '"]:checked'));
      if (el.type === 'email') return /^\S+@\S+\.\S+$/.test(el.value);
      return Boolean(el.value.trim());
    }

    // El name de cada campo es la pregunta que se lee en Slack.
    function readAnswers() {
      var answers = {};
      new FormData(form).forEach(function (value, question) {
        if (question === 'website' || typeof value !== 'string' || !value.trim()) return;
        answers[question] = answers[question] ? answers[question] + ', ' + value : value;
      });
      return Object.keys(answers).map(function (question) {
        return { question: question, answer: answers[question] };
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var allValid = true;
      form.querySelectorAll('[required]').forEach(function (el) {
        var ok = isValid(el);
        el.classList.toggle('bad', !ok);
        if (!ok) allValid = false;
      });
      show('.f-err:not(.f-fail)', !allValid);
      show('.f-fail', false);
      if (!allValid || button.disabled) return;

      button.disabled = true;
      fetch('/api/core/web-forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: form.dataset.form,
          channel: form.dataset.slack,
          answers: readAnswers(),
          website: trap.value,
          page: location.pathname,
          pageLanguage: document.documentElement.lang,
          utmSource: visit.get('utm_source'),
          utmMedium: visit.get('utm_medium'),
          utmCampaign: visit.get('utm_campaign'),
          referrer: document.referrer,
        }),
      })
        .then(function (response) {
          if (!response.ok) throw new Error('web-forms ' + response.status);
          form.classList.add('sent');
          show('.f-ok', true);
          trackLead(form.dataset.form);
        })
        .catch(function () { show('.f-fail', true); })
        .then(function () { button.disabled = false; });
    });
  });
})();
