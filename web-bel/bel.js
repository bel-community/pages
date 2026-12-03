// Cookies, medición y formulario de www.bel.community.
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

  function trackLead() {
    if (advertising) window.fbq('track', 'Lead', { content_name: 'Colegios' });
    if (!measuring) return;
    window.dataLayer.push({ event: 'school_lead_sent' });
    if (window.posthog.capture) window.posthog.capture('school_lead_sent');
  }

  // ---------- Aviso de cookies (Iubenda) ----------
  // Finalidades de Iubenda. Meta exige la de marketing: con la de medición sola, Iubenda lo bloquea.
  var MEASUREMENT = 4;
  var MARKETING = 5;
  window._iub = window._iub || [];
  window._iub.csConfiguration = {
    purposes: '1, 4, 5',
    floatingPreferencesButtonDisplay: 'anchored-bottom-left', // arriba a la derecha tapa el menú en el celular
    callback: {
      onPreferenceExpressedOrNotNeeded: function (preference) {
        var accepts = function (purpose) {
          return !preference || (preference.purposes ? preference.purposes[purpose] : preference.consent);
        };
        if (accepts(MEASUREMENT)) startMeasurement();
        if (accepts(MARKETING)) startMetaPixel();
      },
    },
  };
  loadScript('https://embeds.iubenda.com/widgets/cafd6903-e066-4c1b-b291-021ac3d0add2.js');

  // ---------- Formulario de colegios ----------
  var form = document.getElementById('leadForm');
  if (!form) return;

  // Cada opción se guarda en español aunque la página se vea en otro idioma.
  form.querySelectorAll('option:not([value])').forEach(function (o) { o.value = o.textContent; });

  var invalid = form.querySelector('.f-err');
  var failed = form.querySelector('.f-fail');
  var button = form.querySelector('[type=submit]');

  function isValid(el) {
    if (el.type === 'checkbox') return el.checked;
    if (el.type === 'email') return /^\S+@\S+\.\S+$/.test(el.value);
    return Boolean(el.value.trim());
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var allValid = true;
    form.querySelectorAll('[required]').forEach(function (el) {
      var ok = isValid(el);
      el.classList.toggle('bad', !ok);
      if (!ok) allValid = false;
    });
    invalid.hidden = allValid;
    failed.hidden = true;
    if (!allValid || button.disabled) return;

    button.disabled = true;
    fetch('/api/core/school-leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.nombre.value,
        email: form.email.value,
        school: form.colegio.value,
        city: form.ciudad.value,
        role: form.rol.value,
        studentCount: form.alumnos.value,
        schoolType: form.tipo.value,
        phone: form.tel.value,
        interest: form.interes.value,
        source: form.origen.value,
        message: form.msg.value,
        website: form.website.value,
        pageLanguage: document.documentElement.lang,
        utmSource: visit.get('utm_source'),
        utmMedium: visit.get('utm_medium'),
        utmCampaign: visit.get('utm_campaign'),
        referrer: document.referrer,
      }),
    })
      .then(function (response) {
        if (!response.ok) throw new Error('school-leads ' + response.status);
        form.classList.add('sent');
        form.querySelector('.f-ok').hidden = false;
        trackLead();
      })
      .catch(function () { failed.hidden = false; })
      .then(function () { button.disabled = false; });
  });
})();
