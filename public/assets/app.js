/* Strata Factory · front-end ligero, sin dependencias */
(function () {
  'use strict';
  var WA = '56981749481';
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxvu9ueISa-WO3vgxMC56GCqq_BD9Vq7DJ3cbbIYqvV4PJ0L4VGbT5-MyXBo_uOum0b/exec';
  var DEFAULT_INTRO = 'Hola Strata Factory, quiero cotizar la automatización de un proceso en mi empresa.';
  var NEEDS = {
    whatsapp: 'Atención y ventas por WhatsApp', cobranza: 'Cobranza y conciliación', inventario: 'Inventario y compras',
    postventa: 'Postventa y operaciones', erp: 'Conectar mi ERP', rescate: 'Rescatar un chatbot o piloto',
    costos: 'Bajar costo de WhatsApp e IA', documentos: 'Lectura de documentos y back-office', seguridad: 'IA segura para mi equipo', otro: 'Otro / aún no sé'
  };
  var TZ = { 'America/Santiago': 'Chile', 'America/Lima': 'Perú', 'America/Bogota': 'Colombia', 'America/Mexico_City': 'México', 'America/Guayaquil': 'Ecuador', 'America/Costa_Rica': 'Costa Rica', 'America/Panama': 'Panamá', 'America/Argentina/Buenos_Aires': 'Argentina', 'America/Montevideo': 'Uruguay' };
  var CUR = { CLP: 8000, USD: 10, MXN: 150, COP: 30000, PEN: 30 };
  var CUR_BY_COUNTRY = { Chile: 'CLP', 'Perú': 'PEN', Colombia: 'COP', 'México': 'MXN' };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n) { return Math.round(n).toLocaleString('es-CL'); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function track(name, p) { try { if (window.gtag) window.gtag('event', name, p || {}); } catch (e) {} }
  function store(k, v) { try { if (v !== undefined) sessionStorage.setItem(k, v); return sessionStorage.getItem(k); } catch (e) { return null; } }

  /* ---------- Atribución (UTM, landing, referrer, país) ---------- */
  (function () {
    var p = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (k) { if (p.get(k)) store(k, p.get(k)); });
    if (!store('landing')) store('landing', location.pathname);
    if (!store('ref') && document.referrer) store('ref', document.referrer);
  })();
  function attribution() {
    var o = { landing: store('landing') || location.pathname, referrer: store('ref') || '' };
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (k) { var v = store(k); if (v) o[k] = v; });
    return o;
  }
  function country() {
    var m = { '/chile': 'Chile', '/peru': 'Perú', '/colombia': 'Colombia', '/mexico': 'México' };
    if (m[location.pathname]) return m[location.pathname];
    try { return TZ[Intl.DateTimeFormat().resolvedOptions().timeZone] || ''; } catch (e) { return ''; }
  }
  function waUrl(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (el) track(el.getAttribute('data-track'), { location: el.getAttribute('data-loc') || '', page: location.pathname });
  });

  /* ---------- Revelado al hacer scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (n) { io.observe(n); });
  } else { $$('.rv').forEach(function (n) { n.classList.add('in'); }); }

  /* ---------- Menú móvil ---------- */
  var burger = $('.burger'), menu = $('#menu');
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', open); menu.classList.toggle('open', open);
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    $$('[data-close-menu]').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* ---------- Barra WhatsApp fija: se oculta cerca del formulario final ---------- */
  var bars = [$('#sticky'), $('#fab')].filter(Boolean), contact = $('#contacto');
  if (bars.length && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { bars.forEach(function (b) { b.classList.toggle('hide', en[0].isIntersecting); }); }, { threshold: 0.2 }).observe(contact);
  }

  /* ---------- Formulario previo a WhatsApp + registro en Google Sheet ---------- */
  var dlg = $('#leadDialog'), ctx = { intro: DEFAULT_INTRO, loc: '', extra: '', need: '' };

  function setNeed(form, key) {
    $$('[data-need-chip]', form).forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-need-chip') === key ? 'true' : 'false'); });
    form.setAttribute('data-need', key || '');
  }
  function rubro() { return document.body.getAttribute('data-rubro') || 'otro'; }

  function openForm(trigger) {
    ctx.intro = trigger.getAttribute('data-intro') || DEFAULT_INTRO;
    ctx.loc = trigger.getAttribute('data-loc') || '';
    ctx.extra = trigger.getAttribute('data-ctx') || '';
    ctx.need = trigger.getAttribute('data-need') || '';
    if (!dlg) { location.href = waUrl(ctx.intro); return; }
    var form = $('form', dlg);
    $('#leadWrap', dlg).hidden = false; $('#leadDone', dlg).classList.remove('show');
    $('.err', form).classList.remove('show');
    setNeed(form, ctx.need);
    form.setAttribute('data-s', ctx.need ? '2' : '1');
    $('button[type=submit]', form).disabled = false;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    track('open_form', { location: ctx.loc, page: location.pathname });
    var f = $('[name=nombre]', form); if (ctx.need && f && !f.value) setTimeout(function () { f.focus(); }, 60);
  }
  function closeForm() { if (dlg && dlg.open) dlg.close(); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open-form]');
    if (t) { if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); openForm(t); return; }
    var chip = e.target.closest('[data-need-chip]');
    if (chip) {
      var form = chip.closest('form'), key = chip.getAttribute('data-need-chip');
      setNeed(form, key);
      if (form.classList.contains('steps2')) { form.setAttribute('data-s', '2'); var n = $('[name=nombre]', form); if (n) setTimeout(function () { n.focus(); }, 60); }
      return;
    }
    if (e.target.closest('[data-close]') || e.target === dlg) closeForm();
  });

  // Formularios en línea: preselección por sección
  $$('form[data-lead]:not(.steps2)').forEach(function (f) { var s = f.closest('[data-need]'); setNeed(f, s ? s.getAttribute('data-need') : ''); });

  function buildMessage(d) {
    var l = [ctx.intro, '', '- Nombre: ' + d.nombre, '- WhatsApp: ' + d.whatsapp, '- Quiero automatizar: ' + d.necesidad];
    if (d.email) l.push('- Correo: ' + d.email);
    if (d.detalle) l.push('- Detalle: ' + d.detalle);
    return l.join('\n');
  }

  function onSubmit(e) {
    e.preventDefault();
    var form = e.target, err = $('.err', form), inline = !form.classList.contains('steps2');
    var digits = form.whatsapp.value.replace(/\D/g, '');
    function fail(msg) { err.textContent = msg; err.classList.add('show'); }
    if (form.nombre.value.trim().length < 2) return fail('Escribe tu nombre.');
    if (digits.length < 8 || digits.length > 15) return fail('Ingresa un número de WhatsApp válido, con código de país.');
    if (form.email.value && !/^\S+@\S+\.\S+$/.test(form.email.value.trim())) return fail('Revisa el formato del correo o déjalo en blanco.');
    if (!form.consent.checked) return fail('Necesitamos tu consentimiento para continuar.');
    err.classList.remove('show');

    var need = form.getAttribute('data-need') || ctx.need || 'otro';
    var pais = country();
    var d = {
      nombre: form.nombre.value.trim(), whatsapp: form.whatsapp.value.trim(), email: form.email.value.trim(),
      necesidad: NEEDS[need] || NEEDS.otro, detalle: ctx.extra || '', rubro: rubro(),
      contexto: [ctx.intro, pais ? 'País: ' + pais : '', 'Página: ' + location.pathname, 'Botón: ' + (ctx.loc || 'contacto')].filter(Boolean).join(' | '),
      origen: attribution(), fecha: new Date().toISOString()
    };
    var url = waUrl(buildMessage(d)), spam = !!form.empresa_web.value;
    $('button[type=submit]', form).disabled = true;

    if (!spam) {
      try {
        // Apps Script no devuelve CORS: text/plain y no-cors (respuesta opaca; si no falla, llegó)
        fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), keepalive: true }).catch(function () {});
      } catch (x) {}
      track('generate_lead', { form: inline ? 'inline' : 'sheet', location: ctx.loc, need: need, page: location.pathname });
      track('whatsapp_click', { location: ctx.loc, page: location.pathname });
    }
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (x) {} }
    var first = d.nombre.split(' ')[0];
    if (inline) {
      form.parentNode.innerHTML = '<div class="done show" role="status"><div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m7.5 12.5 3 3 6-6.5"/></svg></div><h3>¡Gracias, ' + first.replace(/[<>&"]/g, '') + '!</h3><p style="color:var(--mute-ink)">Abrimos WhatsApp con tu solicitud. Si no se abrió, toca el botón.</p><a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="' + url + '">Abrir WhatsApp</a></div>';
    } else {
      $('#leadDoneT', dlg).textContent = '¡Gracias, ' + first + '!';
      $('#leadDoneWa', dlg).href = url;
      $('#leadWrap', dlg).hidden = true; $('#leadDone', dlg).classList.add('show');
      form.reset(); setNeed(form, '');
    }
    if (!w) location.href = url;
  }
  $$('form[data-lead]').forEach(function (f) { f.addEventListener('submit', onSubmit); });

  /* ---------- Ficha «tu semana»: Hoy vs Con Strata ---------- */
  $$('[data-ledger]').forEach(function (root) {
    var rows = $$('.lg-rows li', root), tot = $('.tot', root), btns = $$('.sw button', root), timer, max = 14;
    function set(mode) {
      root.setAttribute('data-mode', mode);
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-m') === mode); });
      rows.forEach(function (li) {
        var v = +li.getAttribute(mode === 'auto' ? 'data-b' : 'data-a');
        $('.h', li).textContent = v + ' h';
        $('.bar i', li).style.setProperty('--w', (v / max * 100) + '%');
      });
      tot.textContent = tot.getAttribute(mode === 'auto' ? 'data-b' : 'data-a') + ' h';
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { clearInterval(timer); set(b.getAttribute('data-m')); track('ledger_toggle', { mode: b.getAttribute('data-m') }); });
    });
    if (!reduce && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en, ob) {
        if (!en[0].isIntersecting) return;
        ob.disconnect();
        setTimeout(function () { set('auto'); }, 1400);
        timer = setInterval(function () { set(root.getAttribute('data-mode') === 'auto' ? 'manual' : 'auto'); }, 3800);
      }, { threshold: 0.5 }).observe(root);
    }
  });

  /* ---------- Índice de servicios (acordeón con vista previa) ---------- */
  $$('[data-svc]').forEach(function (list) {
    var rows = $$('.svc-row', list);
    rows.forEach(function (row) {
      $('.svc-h', row).addEventListener('click', function () {
        var was = row.classList.contains('on'), wide = window.innerWidth >= 960;
        rows.forEach(function (r) { r.classList.remove('on'); $('.svc-h', r).setAttribute('aria-expanded', 'false'); });
        if (!was || wide) { row.classList.add('on'); $('.svc-h', row).setAttribute('aria-expanded', 'true'); }
        track('service_open', { service: $('h3', row).textContent });
      });
    });
  });

  /* ---------- Calculadora: ¿cuánto te cuesta hacerlo a mano? ---------- */
  $$('[data-calc]').forEach(function (root) {
    var per = $('#k-per', root), hrs = $('#k-hrs', root), red = $('#k-red', root), cur = $('#k-cur', root), cost = $('#k-cost', root), cta = $('#k-cta', root);
    var first = true, c0 = CUR_BY_COUNTRY[country()];
    if (c0) { cur.value = c0; cost.value = CUR[c0]; }
    function fill(r) { r.style.setProperty('--fill', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }
    function money(n) { try { return new Intl.NumberFormat('es-CL', { style: 'currency', currency: cur.value, maximumFractionDigits: 0 }).format(n); } catch (e) { return '$' + fmt(n); } }
    function render() {
      var p = +per.value, h = +hrs.value, r = +red.value / 100, c = Math.max(0, +cost.value || 0);
      var hoursMonth = p * h * 4.33, now = hoursMonth * c, save = now * r * 12, free = hoursMonth * r;
      $('#k-per-o', root).textContent = p; $('#k-hrs-o', root).textContent = h; $('#k-red-o', root).textContent = Math.round(r * 100) + '%';
      $('#k-now', root).textContent = money(now); $('#k-save', root).textContent = money(save); $('#k-hrsfree', root).textContent = fmt(free);
      [per, hrs, red].forEach(fill);
      var summary = 'Calculadora: ' + p + ' persona(s) x ' + h + ' h/semana, ' + money(c) + '/hora → ' + money(now) + '/mes hoy; ' + Math.round(r * 100) + '% automatizable → ' + money(save) + '/año';
      cta.setAttribute('data-ctx', summary);
      cta.setAttribute('data-intro', 'Hola Strata Factory, usé la calculadora: hoy este proceso me cuesta ' + money(now) + ' al mes. Quiero cotizar automatizarlo.');
      cta.href = waUrl(cta.getAttribute('data-intro'));
    }
    cur.addEventListener('change', function () { cost.value = CUR[cur.value]; render(); });
    root.addEventListener('input', function () { render(); if (first) { first = false; track('calculator_used', { page: location.pathname }); } });
    render();
  });
})();
