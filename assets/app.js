(function () {
  'use strict';
  var WA = '56981749481';
  // Google Apps Script que guarda cada lead en la hoja "Strata Leads" (ver docs/leads-google-sheet.gs)
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxvu9ueISa-WO3vgxMC56GCqq_BD9Vq7DJ3cbbIYqvV4PJ0L4VGbT5-MyXBo_uOum0b/exec';
  var DEFAULT_INTRO = 'Hola Strata Factory, quiero cotizar.';
  var SECTORS = { inmobiliaria: 1, ecommerce: 1, salud: 1 };
  var NEEDS = [
    ['diagnostico', 'Diagnóstico de ROI o rescatar un piloto de IA'],
    ['erp', 'Conectar IA a mi ERP o facturación'],
    ['cumplimiento', 'Cumplimiento de leyes de datos y Shadow AI'],
    ['finops', 'Bajar mi costo de WhatsApp API o de IA'],
    ['whatsapp-ia', 'Agente de WhatsApp o atención con IA'],
    ['operacion', 'Operación de IA administrada'],
    ['capacitacion', 'Capacitar a mi equipo en IA'],
    ['inventario', 'Inventario y operaciones'],
    ['postventa', 'Postventa y garantías'],
    ['producto', 'Productos Strata (lista de espera)'],
    ['web-sistema', 'Desarrollo web o sistema a medida'],
    ['otro', 'Otro problema de mi negocio']
  ];
  var PAISES = ['Chile', 'México', 'Colombia', 'Perú', 'Ecuador', 'Costa Rica', 'Panamá', 'Otro país'];
  var TZ = { 'America/Santiago': 'Chile', 'America/Mexico_City': 'México', 'America/Bogota': 'Colombia', 'America/Lima': 'Perú', 'America/Guayaquil': 'Ecuador', 'America/Costa_Rica': 'Costa Rica', 'America/Panama': 'Panamá' };
  var WA_ICON = '<svg class="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

  function track(name, params) { try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {} }
  function store(key, val) { try { if (val !== undefined) sessionStorage.setItem(key, val); return sessionStorage.getItem(key); } catch (e) { return null; } }

  // Atribución: UTMs y referrer de la primera visita de la sesión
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
  function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }
  function sector() {
    var s = new URLSearchParams(location.search).get('sector');
    if (s && SECTORS[s]) return s;
    var last = location.pathname.replace(/\.html$/, '').replace(/\/$/, '').split('/').pop();
    return SECTORS[last] ? last : 'otro';
  }
  function guessCountry() {
    try { return TZ[Intl.DateTimeFormat().resolvedOptions().timeZone] || 'Chile'; } catch (e) { return 'Chile'; }
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    track(el.getAttribute('data-track'), { location: el.getAttribute('data-loc') || '', page: location.pathname });
  });

  /* ---------- Formulario previo a WhatsApp (diálogo y versión en la página) ---------- */
  var uid = 0;
  function formMarkup() {
    var n = ++uid;
    var needOpts = NEEDS.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('');
    var paisOpts = PAISES.map(function (p) { return '<option>' + p + '</option>'; }).join('');
    function f(id, label, input) { return '<div><label class="fld-lbl" for="' + id + n + '">' + label + '</label>' + input.replace('ID', id + n) + '</div>'; }
    return '<div class="lead-wrap">' +
      '<form class="lead-form grid gap-3.5" novalidate>' +
        f('nombre', 'Nombre *', '<input id="ID" type="text" name="nombre" required minlength="2" autocomplete="name" placeholder="Tu nombre" class="fld">') +
        f('whatsapp', 'WhatsApp *', '<input id="ID" type="tel" name="whatsapp" required inputmode="tel" autocomplete="tel" maxlength="25" placeholder="+56 9 1234 5678" class="fld">') +
        f('email', 'Correo *', '<input id="ID" type="email" name="email" required inputmode="email" autocomplete="email" placeholder="nombre@empresa.cl" class="fld">') +
        '<div class="grid sm:grid-cols-2 gap-3.5">' +
          f('pais', 'País', '<select id="ID" name="pais" class="fld">' + paisOpts + '</select>') +
          f('need', '¿Qué necesitas? *', '<select id="ID" name="necesidad" required class="fld"><option value="">Selecciona una opción</option>' + needOpts + '</select>') +
        '</div>' +
        f('detalle', '¿Qué proceso te consume más tiempo? <span class="font-normal text-slate2">(opcional)</span>', '<textarea id="ID" name="detalle" rows="2" maxlength="500" placeholder="Ej: respondemos 80 consultas diarias por WhatsApp a mano" class="fld"></textarea>') +
        '<input type="text" name="empresa_web" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px] w-0 h-0 opacity-0">' +
        '<label class="flex items-start gap-2.5 text-xs text-slate2 leading-snug"><input type="checkbox" name="consent" required class="mt-0.5 w-5 h-5 shrink-0 accent-[#D8300F]"><span>Acepto que Strata Factory use mis datos solo para responder mi solicitud. <a href="/privacidad" target="_blank" rel="noopener" class="underline">Política de privacidad</a></span></label>' +
        '<p class="lead-err text-sm text-red-700 font-semibold hidden" role="alert"></p>' +
        '<button type="submit" class="btn-wa w-full">' + WA_ICON + '<span>Continuar a WhatsApp</span></button>' +
      '</form>' +
      '<div class="lead-done hidden text-center py-3 grid gap-4" role="status">' +
        '<p class="font-display font-extrabold text-2xl lead-done-title">¡Listo!</p>' +
        '<p class="text-slate2">Abrimos WhatsApp con tu solicitud. Si no se abrió, toca el botón.</p>' +
        '<a class="lead-done-wa btn-wa w-full" href="#" target="_blank" rel="noopener">' + WA_ICON + '<span>Abrir WhatsApp</span></a>' +
        '<button type="button" data-close class="min-h-[44px] px-4 text-sm font-semibold text-slate2 underline lead-close">Cerrar</button>' +
      '</div></div>';
  }

  function bindForm(root, getCtx, onDone) {
    var form = root.querySelector('.lead-form');
    form.pais.value = guessCountry();
    form.whatsapp.addEventListener('input', function () { form.whatsapp.setCustomValidity(''); });
    form.addEventListener('submit', function (e) { e.preventDefault(); submit(form, root, getCtx(), onDone); });
  }

  function setNeed(root, need) {
    var sel = root.querySelector('[name=necesidad]');
    if (sel && need) { for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].value === need) { sel.selectedIndex = i; return; } } }
  }

  function buildMessage(ctx, d) {
    var lines = [ctx.intro, '', '- Nombre: ' + d.nombre, '- WhatsApp: ' + d.whatsapp, '- Correo: ' + d.email, '- País: ' + d.pais, '- Necesito: ' + d.necesidad];
    if (d.detalle) lines.push('- Detalle: ' + d.detalle);
    return lines.join('\n');
  }

  function submit(form, root, ctx, onDone) {
    var err = form.querySelector('.lead-err');
    var digits = form.whatsapp.value.replace(/\D/g, '');
    form.whatsapp.setCustomValidity(digits.length >= 8 && digits.length <= 15 ? '' : 'Ingresa un número de WhatsApp válido (8 a 15 dígitos).');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var sel = form.necesidad;
    var d = {
      nombre: form.nombre.value.trim(),
      whatsapp: form.whatsapp.value.trim(),
      email: form.email.value.trim(),
      pais: form.pais.value,
      necesidad: sel.options[sel.selectedIndex].text,
      detalle: form.detalle.value.trim(),
      rubro: sector(),
      origen: attribution(),
      fecha: new Date().toISOString()
    };
    d.contexto = ctx.intro + ' | País: ' + d.pais + ' | Página: ' + location.pathname + (ctx.loc ? ' | Botón: ' + ctx.loc : '');
    var url = waLink(buildMessage(ctx, d));
    var spam = !!form.empresa_web.value; // campo trampa: un bot lo llena, una persona no
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    err.classList.add('hidden');
    // La hoja actual guarda hasta la columna "Necesidad": país y detalle viajan dentro de ese texto
    var payload = {}; for (var k in d) payload[k] = d[k];
    payload.necesidad = d.necesidad + ' | País: ' + d.pais + (d.detalle ? ' | ' + d.detalle : '');
    if (!spam) {
      try {
        // Apps Script no responde CORS: text/plain en modo no-cors (respuesta opaca; si no falla, llegó)
        fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), keepalive: true }).catch(function () {});
      } catch (x) {}
      track('generate_lead', { form: 'miniform', location: ctx.loc, need: sel.value, country: d.pais, page: location.pathname });
      track('whatsapp_click', { location: ctx.loc, page: location.pathname });
    }
    // window.open debe ir dentro del gesto del usuario; si el navegador lo bloquea, se navega en la misma pestaña
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (x) {} }
    root.querySelector('.lead-done-title').textContent = '¡Gracias, ' + d.nombre.split(' ')[0] + '!';
    root.querySelector('.lead-done-wa').href = url;
    form.classList.add('hidden');
    root.querySelector('.lead-done').classList.remove('hidden');
    form.reset(); form.pais.value = d.pais; btn.disabled = false;
    if (onDone) onDone();
    if (!w) { location.href = url; }
  }

  // Versión en la página (sección #contacto)
  document.querySelectorAll('[data-inline-form]').forEach(function (box) {
    box.innerHTML = formMarkup();
    var ctx = { intro: box.getAttribute('data-intro') || DEFAULT_INTRO, loc: box.getAttribute('data-loc') || 'contacto' };
    setNeed(box, box.getAttribute('data-need'));
    bindForm(box, function () { return ctx; });
    var c = box.querySelector('.lead-close'); if (c) c.hidden = true;
  });

  // Diálogo (botones de WhatsApp y [data-open-form])
  var dlg = null, dctx = { intro: DEFAULT_INTRO, loc: '' };
  function buildDialog() {
    var d = document.createElement('dialog');
    d.id = 'leadDialog';
    d.setAttribute('aria-labelledby', 'leadTitle');
    d.className = 'w-[min(94vw,30rem)] max-h-[94dvh] overflow-y-auto rounded-2xl bg-white text-ink shadow-2xl p-0';
    d.innerHTML = '<div class="p-5 md:p-7 relative">' +
      '<button type="button" data-close class="absolute top-2 right-2 w-11 h-11 flex items-center justify-center text-3xl text-slate2 hover:text-ink" aria-label="Cerrar">&times;</button>' +
      '<div class="lead-head"><h2 id="leadTitle" class="font-display font-extrabold text-xl md:text-2xl leading-tight pr-8">Cuéntanos tu caso y abrimos WhatsApp con tu solicitud lista</h2>' +
      '<p class="text-sm text-slate2 mt-1.5 mb-4">Conversación inicial de 15 minutos, sin costo.</p></div>' + formMarkup() + '</div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-close]')) closeForm(); });
    d.addEventListener('close', function () { document.documentElement.classList.remove('overflow-hidden'); });
    bindForm(d, function () { return dctx; }, function () { d.querySelector('.lead-head').classList.add('hidden'); });
    return d;
  }
  function textParam(a) { try { return new URL(a.href).searchParams.get('text') || ''; } catch (e) { return ''; } }
  function openForm(t) {
    dctx.loc = t.getAttribute('data-loc') || '';
    dctx.intro = t.getAttribute('data-intro') || textParam(t) || DEFAULT_INTRO;
    if (!dlg) dlg = buildDialog();
    dlg.querySelector('.lead-form').classList.remove('hidden');
    dlg.querySelector('.lead-done').classList.add('hidden');
    dlg.querySelector('.lead-head').classList.remove('hidden');
    dlg.querySelector('.lead-err').classList.add('hidden');
    setNeed(dlg, t.getAttribute('data-need'));
    document.documentElement.classList.add('overflow-hidden');
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var first = dlg.querySelector('[name=nombre]');
    if (first && !first.value) first.focus();
  }
  function closeForm() {
    if (!dlg) return;
    if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
    document.documentElement.classList.remove('overflow-hidden');
  }
  // Todo enlace a WhatsApp y todo [data-open-form] abren el formulario (salvo [data-direct]); sin JS siguen siendo enlaces normales
  document.addEventListener('click', function (e) {
    var t = e.target.closest('a[href^="https://wa.me/"], [data-open-form]');
    if (!t || t.hasAttribute('data-direct')) return;
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openForm(t);
  });

  /* ---------- Calculadora de WhatsApp API ---------- */
  var wc = document.getElementById('waCalc');
  if (wc) {
    var usd = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
    var wUsed = false;
    var g = function (id) { return wc.querySelector('#' + id); };
    var wrender = function () {
      var rate = parseFloat(g('w-pais').value) || 0;
      var conv = parseFloat(g('w-conv').value) || 0;
      var msgs = parseFloat(g('w-msgs').value) || 0;
      var util = g('w-util') ? Math.max(0, parseFloat(g('w-util').value) || 0) : Math.round(conv * 2 / 3);
      var bill = function (m) { return (Math.max(0, conv * m - 1000) + util) * rate * 12; };
      var hoy = bill(msgs), nuevo = bill(Math.min(msgs, 2.5)), ahorro = Math.max(0, hoy - nuevo);
      g('w-conv-v').textContent = conv.toLocaleString('es-CL');
      g('w-msgs-v').textContent = msgs;
      g('w-hoy').textContent = usd.format(hoy);
      g('w-nuevo').textContent = usd.format(nuevo);
      g('w-ahorro').textContent = usd.format(ahorro);
      var pais = g('w-pais').options[g('w-pais').selectedIndex].text;
      g('w-pct').textContent = hoy > 0 && ahorro > 0 ? 'Recorte de ' + Math.round(ahorro / hoy * 1000) / 10 + '% de la factura de mensajería.' : (rate < 0.002 ? 'En ' + pais + ' la tarifa de Meta es muy baja: el mayor ahorro está en el rescate de pilotos y en el costo de modelos.' : 'Tu bot ya envía pocos mensajes por consulta.');
      var txt = 'Hola Strata Factory, usé la calculadora de WhatsApp API (' + pais + '): ' + conv.toLocaleString('es-CL') + ' conversaciones al mes, ' + msgs + ' mensajes por consulta. Pago ≈ ' + usd.format(hoy) + ' al año y podría ahorrar ≈ ' + usd.format(ahorro) + '. Quiero bajar mi factura.';
      var cta = g('w-cta'); cta.href = waLink(txt); cta.setAttribute('data-intro', txt);
    };
    wc.addEventListener('input', function () { wrender(); if (!wUsed) { wUsed = true; track('calculator_used', { calc: 'whatsapp', page: location.pathname }); } });
    wrender();
  }

  /* ---------- Calculadora de costo de tarea manual ---------- */
  var calc = document.getElementById('calc');
  if (calc) {
    var clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
    var used = false;
    var num = function (id) { return Math.max(0, parseFloat(calc.querySelector('#' + id).value) || 0); };
    var render = function () {
      var personas = num('c-personas'), horas = num('c-horas'), costo = num('c-costo'), red = num('c-red');
      var mensual = personas * horas * 4.33 * costo, ahorro = mensual * red / 100;
      calc.querySelector('#c-personas-v').textContent = personas;
      calc.querySelector('#c-horas-v').textContent = horas;
      calc.querySelector('#c-red-v').textContent = red + '%';
      calc.querySelector('#c-mensual').textContent = clp.format(mensual);
      calc.querySelector('#c-ahorro').textContent = clp.format(ahorro);
      calc.querySelector('#c-anual').textContent = clp.format(ahorro * 12);
      var txt = 'Hola Strata Factory, usé la calculadora: ' + personas + ' persona(s) dedican ' + horas + ' h/semana a una tarea manual (' + clp.format(costo) + '/hora) ≈ ' + clp.format(mensual) + ' al mes. Quiero validar cuánto se puede automatizar.';
      var cta = calc.querySelector('#c-cta'); cta.href = waLink(txt); cta.setAttribute('data-intro', txt);
    };
    calc.addEventListener('input', function () { render(); if (!used) { used = true; track('calculator_used', { calc: 'manual', page: location.pathname }); } });
    render();
  }

  /* ---------- Test: ¿por qué falló tu piloto? ---------- */
  var test = document.getElementById('pilotTest');
  if (test) {
    var R = {
      rescate: ['Rescate de pilotos de IA', '/servicios/rescate-pilotos-ia', 'Tu piloto responde mal o no llegó a producción. Conviene separar lo exacto de lo que razona el modelo, agregar control humano y medir con casos reales.'],
      erp: ['IA conectada a tu ERP', '/servicios/integracion-erp-mcp', 'El problema está en los datos y en la conexión. Conviene conectar tu ERP por API oficial o MCP, con permisos mínimos y datos maestros depurados.'],
      cumpl: ['Cumplimiento de IA y control de Shadow AI', '/servicios/cumplimiento-ia-shadow-ai', 'Tu equipo usa IA sin control y vienen exigencias legales. Conviene un entorno aprobado, filtros de datos personales y bitácoras.'],
      finops: ['FinOps de WhatsApp API y modelos', '/servicios/finops-whatsapp-api', 'Funciona, pero cuesta más de lo que debería. Conviene consolidar mensajes y optimizar el uso de modelos.'],
      equipo: ['Capacitación en IA aplicada', '/servicios/capacitacion-ia-equipos', 'La herramienta está, pero el equipo no la adopta. Conviene un taller con relator en vivo sobre tus propios procesos.'],
      diag: ['Diagnóstico de ROI', '/servicios/diagnostico-roi-ia', 'Sin línea base no se puede probar el retorno. Conviene medir el antes y definir el primer sprint con números.']
    };
    var ORDER = ['rescate', 'erp', 'cumpl', 'finops', 'equipo', 'diag'];
    var NEEDMAP = { rescate: 'diagnostico', erp: 'erp', cumpl: 'cumplimiento', finops: 'finops', equipo: 'capacitacion', diag: 'diagnostico' };
    test.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!test.checkValidity()) { test.reportValidity(); return; }
      var s = { rescate: 0, erp: 0, cumpl: 0, finops: 0, equipo: 0, diag: 0 };
      test.querySelectorAll('input[type=radio]:checked').forEach(function (r) {
        var o = JSON.parse(r.getAttribute('data-s') || '{}'); for (var k in o) s[k] += o[k];
      });
      var best = ORDER[0]; ORDER.forEach(function (k) { if (s[k] > s[best]) best = k; });
      var r = R[best], box = document.getElementById('testResult');
      document.getElementById('testName').textContent = r[0];
      document.getElementById('testWhy').textContent = r[2];
      document.getElementById('testLink').href = r[1];
      var cta = document.getElementById('testCta');
      var txt = 'Hola Strata Factory, hice el test de pilotos de IA y me salió: ' + r[0] + '. Quiero hablar de mi caso.';
      cta.href = waLink(txt); cta.setAttribute('data-intro', txt); cta.setAttribute('data-need', NEEDMAP[best]);
      box.classList.remove('hidden'); box.focus(); box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      track('test_completed', { result: best, page: location.pathname });
    });
  }

  /* ---------- Barra móvil y botón flotante: se ocultan al llegar al formulario de contacto ---------- */
  var bar = document.getElementById('stickyBar'), fl = document.getElementById('floatWA'), contact = document.getElementById('contacto');
  if ((bar || fl) && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var on = en[0].isIntersecting;
      if (bar) bar.classList.toggle('translate-y-full', on);
      if (fl) fl.classList.toggle('!hidden', on);
    }, { threshold: 0.15 }).observe(contact);
  }

  /* ---------- Animaciones que se activan al entrar en pantalla ---------- */
  var rv = document.querySelectorAll('[data-reveal]');
  if (rv.length && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in-view'); ro.unobserve(x.target); } }); }, { threshold: 0.25 });
    rv.forEach(function (n) { ro.observe(n); });
  } else { rv.forEach(function (n) { n.classList.add('in-view'); }); }

  /* ---------- Abrir el acordeón que corresponde al # de la dirección ---------- */
  function openHash() {
    var id = location.hash.slice(1); if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS') { el.open = true; setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 30); }
  }
  openHash(); window.addEventListener('hashchange', openHash);

  /* ---------- Menú (móvil y tablet) ---------- */
  var menuBtn = document.getElementById('menuBtn'), menu = document.getElementById('mobileMenu');
  if (menuBtn && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('hidden', !open);
      document.getElementById('iconOpen').classList.toggle('hidden', open);
      document.getElementById('iconClose').classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    menuBtn.addEventListener('click', function () { setMenu(menu.classList.contains('hidden')); track('menu_toggle'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }
})();
