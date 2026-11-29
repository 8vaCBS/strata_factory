/* Strata Factory · front-end ligero, sin dependencias */
(function () {
  'use strict';
  var WA = '56981749481';
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxvu9ueISa-WO3vgxMC56GCqq_BD9Vq7DJ3cbbIYqvV4PJ0L4VGbT5-MyXBo_uOum0b/exec';
  var DEFAULT_INTRO = 'Hola Strata Factory, quiero conversar sobre IA para mi empresa.';
  var NEEDS = {
    piloto: 'Rescatar un piloto de IA', erp: 'Conectar IA con mi ERP', cumplimiento: 'Cumplimiento y Shadow AI',
    finops: 'Bajar costo de WhatsApp e IA', equipos: 'Capacitar a mi equipo', diagnostico: 'Diagnóstico de ROI', otro: 'Otra necesidad'
  };
  var TZ = { 'America/Santiago': 'Chile', 'America/Lima': 'Perú', 'America/Bogota': 'Colombia', 'America/Mexico_City': 'México', 'America/Guayaquil': 'Ecuador', 'America/Montevideo': 'Uruguay', 'America/Costa_Rica': 'Costa Rica', 'America/Panama': 'Panamá', 'America/Argentina/Buenos_Aires': 'Argentina', 'America/Sao_Paulo': 'Brasil' };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n) { return Math.round(n).toLocaleString('es-CL'); };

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

  /* ---------- Revelado y contadores ---------- */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count')), pre = el.getAttribute('data-prefix') || '', suf = el.getAttribute('data-suffix') || '';
    if (reduce || isNaN(to)) return;
    var t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
      el.textContent = pre + v + suf;
      if (k < 1) requestAnimationFrame(step);
    }
    el.textContent = pre + '0' + suf;
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        x.target.classList.add('in');
        $$('[data-count]', x.target).forEach(countUp);
        if (x.target.hasAttribute('data-count')) countUp(x.target);
        io.unobserve(x.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (n) {
      if (n.parentNode && n.parentNode.classList.contains('scroller') && window.innerWidth < 760) { n.classList.add('in'); $$('[data-count]', n).forEach(countUp); }
      else io.observe(n);
    });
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

  /* ---------- Tabs ---------- */
  $$('[role=tablist]').forEach(function (list) {
    var tabs = $$('[role=tab]', list);
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) t.focus();
      t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
      t.addEventListener('click', function () { select(t); track('tab_select', { tab: t.textContent.trim().slice(0, 40) }); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, j = k === 'ArrowRight' ? i + 1 : k === 'ArrowLeft' ? i - 1 : null;
        if (j === null) return; e.preventDefault(); select(tabs[(j + tabs.length) % tabs.length], true);
      });
    });
  });

  /* ---------- Puntos de scroller ---------- */
  [['pains', 'paindots'], ['ccs', 'ccdots']].forEach(function (pair) {
    var sc = document.getElementById(pair[0]), dots = document.getElementById(pair[1]);
    if (!sc || !dots) return;
    var d = $$('i', dots);
    sc.addEventListener('scroll', function () {
      var c = sc.scrollLeft + sc.clientWidth / 2, best = 0, bd = 1e9;
      $$(':scope > *', sc).forEach(function (n, i) { var dist = Math.abs(n.offsetLeft + n.offsetWidth / 2 - c); if (dist < bd) { bd = dist; best = i; } });
      d.forEach(function (x, i) { x.classList.toggle('on', i === best); });
    }, { passive: true });
  });

  /* ---------- Hero: resalta capas en ciclo ---------- */
  var legend = $('#legend');
  if (legend && !reduce) {
    var items = $$('li', legend), slabs = $$('.slab'), idx = 0;
    setInterval(function () {
      items.forEach(function (li, i) { li.classList.toggle('on', i === idx); });
      slabs.forEach(function (s) { var on = +s.getAttribute('data-i') === idx; s.style.filter = on ? 'drop-shadow(0 0 14px rgba(255,59,82,.65))' : ''; });
      idx = (idx + 1) % items.length;
    }, 1800);
  }

  /* ---------- Cuenta regresiva del calendario ---------- */
  $$('[data-countdown]').forEach(function (el) {
    var d = new Date(el.getAttribute('data-countdown') + 'T00:00:00'), days = Math.ceil((d - new Date()) / 864e5);
    if (isNaN(days)) return;
    if (days <= 0) { el.textContent = 'Ya vigente'; el.classList.add('ok'); el.closest('.ev-i').classList.add('past'); }
    else el.textContent = 'Faltan ' + fmt(days) + ' días';
  });

  /* ---------- Barra WhatsApp fija: se oculta cerca del formulario ---------- */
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
    var btn = $('button[type=submit]', form); btn.disabled = false;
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
    var l = [ctx.intro, '', '- Nombre: ' + d.nombre, '- WhatsApp: ' + d.whatsapp, '- Necesito: ' + d.necesidad];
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
      contexto: [ctx.intro, pais ? 'País: ' + pais : '', 'Página: ' + location.pathname, 'Botón: ' + (inline ? (ctx.loc || 'contacto') : ctx.loc)].filter(Boolean).join(' | '),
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
      var box = form.parentNode;
      box.innerHTML = '<div class="done show" role="status"><div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m7.5 12.5 3 3 6-6.5"/></svg></div><h3>¡Gracias, ' + first.replace(/[<>&"]/g, '') + '!</h3><p style="color:var(--mute-ink)">Abrimos WhatsApp con tu solicitud. Si no se abrió, toca el botón.</p><a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="' + url + '">Abrir WhatsApp</a></div>';
    } else {
      $('#leadDoneT', dlg).textContent = '¡Gracias, ' + first + '!';
      $('#leadDoneWa', dlg).href = url;
      $('#leadWrap', dlg).hidden = true; $('#leadDone', dlg).classList.add('show');
      form.reset(); setNeed(form, '');
    }
    if (!w) location.href = url;
  }
  $$('form[data-lead]').forEach(function (f) { f.addEventListener('submit', onSubmit); });

  /* ---------- Calculadora WhatsApp ---------- */
  $$('[data-calc]').forEach(function (root) {
    var sel = $('#c-pais', root), conv = $('#c-conv', root), msg = $('#c-msg', root), util = $('#c-util', root), cta = $('#c-cta', root);
    var out = function (id, v) { $('#' + id, root).textContent = v; };
    function fill(r) { var p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty('--fill', p + '%'); }
    var first = true;
    function render() {
      var rate = parseFloat(sel.options[sel.selectedIndex].getAttribute('data-rate')), c = +conv.value, m = +msg.value, u = +util.value;
      var mo = Math.min(m, 2.5);
      var now = Math.max(0, c * m - 1000) + u, opt = Math.max(0, c * mo - 1000) + u;
      var cn = now * rate, co = opt * rate, save = (cn - co) * 12, pct = now ? (1 - opt / now) * 100 : 0;
      out('c-conv-o', fmt(c)); out('c-msg-o', m); out('c-util-o', fmt(u));
      out('c-now-l', 'Hoy · ' + m + ' mensajes por conversación');
      out('c-save', 'USD ' + fmt(save)); out('c-now', 'USD ' + fmt(cn) + '/mes'); out('c-opt', 'USD ' + fmt(co) + '/mes');
      out('c-pct', '−' + pct.toFixed(1).replace('.', ',') + '% de mensajes facturables');
      $('#c-now-b', root).style.setProperty('--w', '100%');
      $('#c-opt-b', root).style.setProperty('--w', Math.max(4, cn ? co / cn * 100 : 4) + '%');
      $('#c-flag', root).classList.toggle('show', sel.value === 'CO');
      [conv, msg, util].forEach(fill);
      var name = sel.options[sel.selectedIndex].text;
      var summary = 'Calculadora WhatsApp: ' + name + ', ' + fmt(c) + ' conv/mes, ' + m + ' msg/conv, ' + fmt(u) + ' avisos → hoy USD ' + fmt(cn) + '/mes, optimizado USD ' + fmt(co) + '/mes, ahorro USD ' + fmt(save) + '/año';
      if (cta) { cta.setAttribute('data-ctx', summary); cta.setAttribute('data-intro', 'Hola Strata Factory, usé la calculadora de WhatsApp API (' + name + '): mi ahorro estimado es USD ' + fmt(save) + ' al año. Quiero validarlo.'); cta.href = waUrl(cta.getAttribute('data-intro')); }
    }
    root.addEventListener('input', function () { render(); if (first) { first = false; track('calculator_used', { page: location.pathname }); } });
    render();
  });

  /* ---------- Motor de tests (piloto y cumplimiento) ---------- */
  var NEED_BY_CODE = { '2A': 'piloto', '2B': 'erp', '2C': 'cumplimiento', '2D': 'finops', L4: 'equipos', L1: 'diagnostico', L3: 'diagnostico' };
  var ORDER = ['2A', '2B', '2C', '2D', 'L4', 'L1', 'L3'];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ARR = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function ctaBtn(label, need, intro, extra, loc) {
    return '<a class="btn btn-wa btn-block" href="' + esc(waUrl(intro)) + '" data-open-form data-need="' + need + '" data-loc="' + loc + '" data-intro="' + esc(intro) + '" data-ctx="' + esc(extra) + '" data-track="cta_click" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="22" height="22"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg><span>' + label + '</span></a>';
  }

  $$('[data-quiz]').forEach(function (root) {
    var kind = root.getAttribute('data-quiz'), cfg = JSON.parse($('[data-cfg]', root).textContent), box = $('.qbox', root);
    var n = 0, scores, answers, pais;
    function prog(i, total) { return '<div class="prog" aria-hidden="true"><i style="width:' + Math.round(i / total * 100) + '%"></i></div>'; }
    function start() { scores = {}; answers = []; pais = null; n = 0; track('quiz_start', { quiz: kind }); next(); }
    function next() { if (kind === 'piloto') stepPiloto(); else stepCumpl(); }

    function stepPiloto() {
      if (n >= cfg.qs.length) return resultPiloto();
      var q = cfg.qs[n];
      box.innerHTML = prog(n, cfg.qs.length) + '<div class="qn">Pregunta ' + (n + 1) + ' de ' + cfg.qs.length + '</div><div class="q">' + esc(q.q) + '</div><div class="opts">' +
        q.o.map(function (o, i) { return '<button type="button" class="opt" data-o="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>';
      $$('.opt', box).forEach(function (b) {
        b.addEventListener('click', function () {
          var o = q.o[+b.getAttribute('data-o')]; answers.push(o[0]);
          Object.keys(o[1]).forEach(function (k) { scores[k] = (scores[k] || 0) + o[1][k]; });
          b.classList.add('sel'); n++; setTimeout(stepPiloto, 180);
        });
      });
    }
    function resultPiloto() {
      var best = ORDER[0], bv = -1;
      ORDER.forEach(function (k) { if ((scores[k] || 0) > bv) { bv = scores[k] || 0; best = k; } });
      var r = cfg.results[best], need = NEED_BY_CODE[best];
      var intro = 'Hola Strata Factory, hice el test de piloto de IA y mi resultado fue «' + r[0] + '». Quiero que lo revisemos.';
      var extra = 'Test piloto → ' + r[0] + ' · Respuestas: ' + answers.join(' / ');
      track('quiz_complete', { quiz: kind, result: best });
      box.innerHTML = prog(1, 1) + '<div class="res" style="margin-top:18px"><span class="badge">Tu resultado</span><h4>' + esc(r[0]) + '</h4><p>' + esc(r[1]) + '</p>' +
        ctaBtn('Que lo revisen conmigo por WhatsApp', need, intro, extra, 'quiz-piloto') +
        '<a class="link" href="' + r[2] + '">Ver el detalle del servicio ' + ARR + '</a><button class="btn btn-line btn-block" type="button" data-again>Repetir el test</button></div>';
      $('[data-again]', box).addEventListener('click', start);
    }

    function stepCumpl() {
      if (pais === null) {
        box.innerHTML = prog(0, 6) + '<div class="qn">Paso 1 de 6</div><div class="q">¿En qué país opera tu empresa?</div><div class="opts">' +
          cfg.countries.map(function (c, i) { return '<button type="button" class="opt" data-c="' + i + '">' + esc(c[1]) + '</button>'; }).join('') + '</div>';
        $$('.opt', box).forEach(function (b) { b.addEventListener('click', function () { pais = cfg.countries[+b.getAttribute('data-c')]; b.classList.add('sel'); setTimeout(stepCumpl, 180); }); });
        return;
      }
      if (n >= cfg.qs.length) return resultCumpl();
      var q = cfg.qs[n];
      box.innerHTML = prog(n + 1, 6) + '<div class="qn">Pregunta ' + (n + 1) + ' de ' + cfg.qs.length + ' · ' + esc(pais[1]) + '</div><div class="q">' + esc(q[0]) + '</div><div class="opts"><button type="button" class="opt" data-y="1">Sí</button><button type="button" class="opt" data-y="0">No</button></div>';
      $$('.opt', box).forEach(function (b) {
        b.addEventListener('click', function () { var y = b.getAttribute('data-y') === '1'; answers.push(y); scores.t = (scores.t || 0) + (y ? q[1] : 0); b.classList.add('sel'); n++; setTimeout(stepCumpl, 180); });
      });
    }
    function resultCumpl() {
      var s = Math.min(100, scores.t || 0), lvl = s < 30 ? 'Exposición baja' : s < 60 ? 'Exposición media' : 'Exposición alta';
      var tips = [];
      if (answers[0]) tips.push('Entorno corporativo aprobado de IA y política de uso');
      if (answers[1]) tips.push('Inventario de agentes y automatizaciones con IA');
      if (answers[2]) tips.push('Filtros que anonimizan datos personales antes de salir a modelos externos');
      if (answers[3]) tips.push('Flujo automatizado de solicitudes de derechos con plazos legales');
      if (answers[4]) tips.push('Bitácora de decisiones automatizadas con revisión humana');
      if (!tips.length) tips.push('Mantener una matriz de controles alineada a ISO/IEC 42001');
      var intro = 'Hola Strata Factory, hice el autodiagnóstico de cumplimiento IA (' + pais[1] + '): exposición ' + s + '/100 (' + lvl.toLowerCase() + '). Quiero revisar los controles.';
      var extra = 'Autodiagnóstico cumplimiento → ' + pais[1] + ' · ' + s + '/100 · ' + lvl;
      track('quiz_complete', { quiz: kind, result: lvl, score: s });
      box.innerHTML = prog(1, 1) + '<div class="res" style="margin-top:18px"><span class="badge">' + lvl + '</span>' +
        '<div class="gauge"><svg viewBox="0 0 200 110" aria-hidden="true"><path d="M10 100A90 90 0 0 1 64 17.7" fill="none" stroke="#2EE08A" stroke-width="14" stroke-linecap="round"/><path d="M64 17.7A90 90 0 0 1 136 17.7" fill="none" stroke="#FFB020" stroke-width="14"/><path d="M136 17.7A90 90 0 0 1 190 100" fill="none" stroke="#E5001C" stroke-width="14" stroke-linecap="round"/><line class="needle" x1="100" y1="100" x2="100" y2="28" stroke="#0A1030" stroke-width="4" stroke-linecap="round" style="transform:rotate(-90deg)"/><circle cx="100" cy="100" r="8" fill="#0A1030"/></svg><b style="position:static;display:block;margin-top:6px">' + s + '<small style="font-size:.45em;color:var(--mute-ink)">/100</small></b></div>' +
        '<p><b>Marco aplicable en ' + esc(pais[1]) + ':</b> ' + esc(pais[2]) + '.</p><p style="margin-top:-6px"><b>Controles a priorizar:</b></p><ul class="checks" style="margin-top:-6px">' +
        tips.map(function (t) { return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7.5 12.5 3 3 6-6.5"/></svg><span>' + esc(t) + '</span></li>'; }).join('') + '</ul>' +
        ctaBtn('Revisar mis controles por WhatsApp', 'cumplimiento', intro, extra, 'quiz-cumplimiento') +
        '<p class="note">Orientación técnica, no asesoría legal.</p><button class="btn btn-line btn-block" type="button" data-again>Repetir</button></div>';
      requestAnimationFrame(function () { setTimeout(function () { var nd = $('.needle', box); if (nd) nd.style.transform = 'rotate(' + (-90 + s * 1.8) + 'deg)'; }, 60); });
      $('[data-again]', box).addEventListener('click', start);
    }
    var st = $('[data-quiz-start]', root);
    if (st) st.addEventListener('click', start);
  });
})();
