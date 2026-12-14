(function () {
  var WA = '56981749481';
  // Google Apps Script que guarda cada lead en la hoja "Strata Leads" (ver docs/leads-google-sheet.gs)
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxvu9ueISa-WO3vgxMC56GCqq_BD9Vq7DJ3cbbIYqvV4PJ0L4VGbT5-MyXBo_uOum0b/exec';
  var DEFAULT_INTRO = 'Hola Strata Factory, quiero cotizar un proyecto.';
  var SECTORS = { inmobiliaria: 1, ecommerce: 1, salud: 1, automotriz: 1, servicios: 1 };
  var NEEDS = [
    ['mini-crm', 'Mini CRM o sistema de leads'],
    ['automatizar-whatsapp', 'Automatizar WhatsApp y atención'],
    ['conectar-sistemas', 'Ordenar mis planillas y sistemas'],
    ['mini-saas', 'Dashboard o mini SaaS a medida'],
    ['reemplazar-licencia', 'Dejar de pagar una plataforma cara'],
    ['web-marketing', 'Sitio web o marketing digital'],
    ['otro', 'Otro proyecto']
  ];
  // País a partir del prefijo telefónico (no se pregunta: menos fricción)
  var COUNTRIES = { '56': 'Chile', '52': 'México', '57': 'Colombia', '51': 'Perú', '593': 'Ecuador', '506': 'Costa Rica',
    '507': 'Panamá', '598': 'Uruguay', '595': 'Paraguay', '591': 'Bolivia', '54': 'Argentina', '55': 'Brasil',
    '34': 'España', '1': 'EE. UU. / Canadá' };
  function parsePhone(raw) {
    var t = (raw || '').trim();
    var digits = t.replace(/\D/g, '');
    if (t.charAt(0) === '+') { /* ya trae prefijo */ }
    else if (digits.indexOf('00') === 0) digits = digits.slice(2);
    else if (!(digits.indexOf('56') === 0 && digits.length === 11)) digits = '56' + digits.replace(/^0+/, ''); // sin prefijo: se asume Chile
    var code = '';
    [3, 2, 1].some(function (n) { var c = digits.slice(0, n); if (COUNTRIES[c]) { code = c; return true; } return false; });
    return { digits: digits, code: code, country: COUNTRIES[code] || 'Otro', e164: '+' + digits };
  }
  var WA_ICON = '<svg class="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

  /* ---------- Píxel de Meta: solo carga si hay ID. Sin eventos automáticos para no enviar datos del formulario ---------- */
  var META_PIXEL_ID = '2404740373620059'; // conjunto de datos "Strata Cotizaciones"
  if (META_PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('set', 'autoConfig', false, META_PIXEL_ID);
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function track(name, params) {
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {}
  }

  function store(key, val) {
    try { if (val !== undefined) sessionStorage.setItem(key, val); return sessionStorage.getItem(key); } catch (e) { return null; }
  }

  // Atribución: guarda UTMs y referrer de la primera visita de la sesión
  (function captureAttribution() {
    var p = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'].forEach(function (k) {
      if (p.get(k)) store(k, p.get(k));
    });
    if (!store('landing')) store('landing', location.pathname);
    if (!store('ref') && document.referrer) store('ref', document.referrer);
  })();

  function attribution() {
    var o = { landing: store('landing') || location.pathname, referrer: store('ref') || '' };
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'].forEach(function (k) {
      var v = store(k); if (v) o[k] = v;
    });
    return o;
  }

  function waLink(text) {
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  // Rubro sin preguntarlo: viene de ?sector= o de la página de caso que visita
  function sector() {
    var s = new URLSearchParams(location.search).get('sector');
    if (s && SECTORS[s]) return s;
    var last = location.pathname.replace(/\.html$/, '').replace(/\/$/, '').split('/').pop();
    return SECTORS[last] ? last : 'general';
  }

  // Eventos de clic: data-track="nombre_evento" data-loc="ubicacion"
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    track(el.getAttribute('data-track'), { location: el.getAttribute('data-loc') || '', page: location.pathname });
  });

  /* ---------- Miniform previo a WhatsApp (mismo concepto que cafepanda.cl) ---------- */
  var dlg = null;
  var ctx = { intro: DEFAULT_INTRO, loc: '' };

  function field(label, input) {
    return '<label class="block"><span class="block text-sm font-semibold text-gray-700 mb-1">' + label + '</span>' + input + '</label>';
  }
  var INPUT = 'w-full min-h-[48px] px-4 py-3 bg-white border border-gray-300 rounded-xl text-base focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20';

  function buildDialog() {
    var opts = '<option value="">Selecciona una opción</option>' + NEEDS.map(function (n) {
      return '<option value="' + n[0] + '">' + n[1] + '</option>';
    }).join('');
    var d = document.createElement('dialog');
    d.id = 'leadDialog';
    d.setAttribute('aria-labelledby', 'leadTitle');
    d.className = 'w-[min(92vw,28rem)] max-h-[92dvh] overflow-y-auto rounded-2xl bg-white text-gray-900 shadow-2xl backdrop:bg-black/50';
    d.innerHTML =
      '<div class="p-4 md:p-6 relative">' +
        '<button type="button" data-close class="absolute top-2 right-2 w-11 h-11 flex items-center justify-center text-2xl text-gray-500 hover:text-gray-900" aria-label="Cerrar">&times;</button>' +
        '<div id="leadFormWrap">' +
          '<p class="eyebrow text-brand font-bold uppercase tracking-wider text-xs">Cotización sin compromiso</p>' +
          '<h2 id="leadTitle" class="text-lg md:text-xl font-extrabold leading-tight mt-1 pr-8">Cuéntanos tu proyecto</h2>' +
          '<p class="text-sm text-gray-600 mt-1.5">Déjanos tus datos y abrimos WhatsApp con tu solicitud lista. Respondemos en horario hábil.</p>' +
          '<form id="leadForm" class="space-y-3 mt-3" novalidate>' +
            field('Nombre *', '<input type="text" name="nombre" required minlength="2" autocomplete="name" placeholder="Tu nombre" class="' + INPUT + '">') +
            field('WhatsApp *', '<input type="tel" name="whatsapp" required inputmode="tel" autocomplete="tel" maxlength="25" placeholder="+56 9 1234 5678" class="' + INPUT + '">') +
            field('¿Qué necesitas? *', '<select name="necesidad" required class="' + INPUT + '">' + opts + '</select>') +
            field('Tu proyecto en una línea <span class="font-normal text-gray-500">(opcional)</span>', '<textarea name="detalle" rows="2" maxlength="500" placeholder="Ej: queremos dejar de pagar una plataforma cara" class="' + INPUT + '"></textarea>') +
            field('Correo <span class="font-normal text-gray-500">(opcional)</span>', '<input type="email" name="email" inputmode="email" autocomplete="email" placeholder="nombre@empresa.cl" class="' + INPUT + '">') +
            '<input type="text" name="empresa_web" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px] w-0 h-0 opacity-0">' +
            '<p id="leadError" class="text-sm text-red-700 font-semibold hidden" role="alert"></p>' +
            '<button type="submit" class="flex items-center justify-center gap-2.5 w-full min-h-[52px] rounded-xl bg-wa hover:bg-wa-dark text-white font-bold text-base shadow-md disabled:opacity-60">' + WA_ICON + '<span>Continuar a WhatsApp</span></button>' +
            '<p class="text-xs text-gray-500 leading-snug text-center">Al continuar aceptas nuestra <a href="/privacidad" target="_blank" rel="noopener" class="underline">Política de privacidad</a>. Usamos tus datos solo para responder tu solicitud.</p>' +
          '</form>' +
        '</div>' +
      '<div id="leadDone" class="hidden text-center py-2 space-y-4" role="status">' +
          '<p class="text-lg font-extrabold" id="leadDoneTitle">¡Listo!</p>' +
          '<p class="text-sm text-gray-600">Abrimos WhatsApp con tu solicitud. Si no se abrió, toca el botón. Te respondemos en horario hábil.</p>' +
          '<a id="leadDoneWa" href="#" target="_blank" rel="noopener" class="flex items-center justify-center gap-2.5 w-full min-h-[50px] rounded-xl bg-wa hover:bg-wa-dark text-white font-bold text-base">' + WA_ICON + '<span>Abrir WhatsApp</span></a>' +
          '<button type="button" data-close class="min-h-[44px] px-4 text-sm font-semibold text-gray-600 underline">Cerrar</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(d);

    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]')) closeForm();
    });
    d.addEventListener('close', function () { document.documentElement.classList.remove('overflow-hidden'); });
    d.querySelector('#leadForm').addEventListener('submit', onSubmit);
    d.querySelector('[name=whatsapp]').addEventListener('input', function (e) { e.target.setCustomValidity(''); });
    return d;
  }

  function textParam(a) {
    try { return new URL(a.href).searchParams.get('text') || ''; } catch (e) { return ''; }
  }

  function openForm(trigger) {
    ctx.loc = trigger.getAttribute('data-loc') || '';
    ctx.intro = textParam(trigger) || DEFAULT_INTRO;
    if (!dlg) dlg = buildDialog();
    dlg.querySelector('#leadFormWrap').classList.remove('hidden');
    dlg.querySelector('#leadDone').classList.add('hidden');
    dlg.querySelector('#leadError').classList.add('hidden');
    var needSel = dlg.querySelector('[name=necesidad]');
    if (needSel) needSel.value = trigger.getAttribute('data-need') || ''; // el botón de cada servicio llega con la opción elegida
    var btn = dlg.querySelector('#leadForm button[type=submit]');
    btn.disabled = false;
    var wa = dlg.querySelector('[name=whatsapp]');
    if (wa && !wa.value) wa.value = '+56 ';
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

  function buildMessage(d) {
    var lines = [ctx.intro, '', '- Nombre: ' + d.nombre, '- WhatsApp: ' + d.whatsapp, '- País: ' + d.pais];
    if (d.email) lines.push('- Correo: ' + d.email);
    lines.push('- Necesito: ' + d.necesidad);
    if (d.detalle) lines.push('- Proyecto: ' + d.detalle);
    return lines.join('\n');
  }

  function onSubmit(e) {
    e.preventDefault();
    var form = e.target;
    var err = form.querySelector('#leadError');
    var ph = parsePhone(form.whatsapp.value);
    var msg = '';
    if (ph.digits.length < 8 || ph.digits.length > 15) msg = 'Ingresa un número de WhatsApp válido (8 a 15 dígitos).';
    else if (ph.code === '56' && ph.digits.length !== 11) msg = 'Revisa tu número: en Chile son 9 dígitos después de +56.';
    form.whatsapp.setCustomValidity(msg);
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var btn = form.querySelector('button[type=submit]');
    var sel = form.necesidad;
    var d = {
      nombre: form.nombre.value.trim(),
      whatsapp: ph.e164,
      pais: ph.country,
      email: form.email.value.trim(),
      necesidad: sel.options[sel.selectedIndex].text,
      detalle: form.detalle.value.trim(),
      rubro: sector(),
      canal: 'miniform',
      boton: ctx.loc,
      pagina: location.pathname,
      origen: attribution(),
      fecha: new Date().toISOString()
    };
    var text = buildMessage(d);
    d.contexto = text; // idéntico al mensaje que se envía por WhatsApp
    var url = waLink(text);
    var spam = !!form.empresa_web.value; // campo trampa: un bot lo llena, una persona no

    btn.disabled = true;
    err.classList.add('hidden');

    if (!spam) {
      try {
        // Apps Script no responde CORS: text/plain en modo no-cors (respuesta opaca; si no falla, llegó)
        fetch(ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(d),
          keepalive: true
        }).catch(function () {});
      } catch (x) {}
      track('generate_lead', { method: 'miniform', form: 'miniform', location: ctx.loc, need: sel.value, country: ph.country, page: location.pathname });
      track('whatsapp_click', { location: ctx.loc, page: location.pathname });
      try { if (window.fbq) window.fbq('track', 'Lead'); } catch (x) {}
    }

    // window.open debe ir dentro del gesto del usuario; si el navegador lo bloquea, se navega en la misma pestaña
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (x) {} }
    document.getElementById('leadDoneTitle').textContent = '¡Gracias, ' + d.nombre.split(' ')[0] + '!';
    document.getElementById('leadDoneWa').href = url;
    dlg.querySelector('#leadFormWrap').classList.add('hidden');
    dlg.querySelector('#leadDone').classList.remove('hidden');
    form.reset();
    if (!w) { location.href = url; }
  }

  // Todo enlace a WhatsApp y todo [data-open-form] abren el miniform (sin JS siguen siendo enlaces normales)
  document.addEventListener('click', function (e) {
    var t = e.target.closest('a[href^="https://wa.me/"], [data-open-form]');
    if (!t) return;
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openForm(t);
  });

  /* ---------- Calculadora de costo de procesos manuales ---------- */
  var calc = document.getElementById('calc');
  if (calc) {
    var fmt = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
    var used = false;
    function num(id) { return Math.max(0, parseFloat(calc.querySelector('#' + id).value) || 0); }
    function render() {
      var personas = num('c-personas'), horas = num('c-horas'), costo = num('c-costo');
      var red = num('c-red');
      var mensual = personas * horas * 4.33 * costo;
      var ahorro = mensual * red / 100;
      document.getElementById('c-red-val').textContent = red + '%';
      document.getElementById('c-mensual').textContent = fmt.format(mensual);
      document.getElementById('c-ahorro').textContent = fmt.format(ahorro);
      document.getElementById('c-anual').textContent = fmt.format(ahorro * 12);
      var cta = document.getElementById('c-cta');
      cta.href = waLink('Hola Strata Factory, usé la calculadora: ' + personas + ' persona(s) dedican ' + horas +
        ' h/semana a una tarea manual (' + fmt.format(costo) + '/hora) ≈ ' + fmt.format(mensual) +
        ' al mes. Quiero validar cuánto se puede automatizar.');
    }
    calc.addEventListener('input', function () {
      render();
      if (!used) { used = true; track('calculator_used', { page: location.pathname }); }
    });
    render();
  }

  /* ---------- Aparición suave y contadores (mejora progresiva; el texto final ya está en el HTML) ---------- */
  (function reveal() {
    var els = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var nf = new Intl.NumberFormat('es-CL');
    function countUp(el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (!target || reduce) return;
      var node = el.firstChild; // el número es el primer nodo de texto; el "%" va en un <span> aparte
      if (!node || node.nodeType !== 3) return;
      var prefix = (node.nodeValue.match(/^[^\d]*/) || [''])[0];
      var t0 = null;
      function frame(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3);
        node.nodeValue = prefix + nf.format(Math.round(target * e));
        if (k < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    function show(el) {
      el.classList.add('in');
      el.querySelectorAll('[data-count]').forEach(countUp);
    }
    window.__rv = true;
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- Maqueta "en vivo" del mini CRM (decorativa): llegan leads, avanzan de etapa, suben los contadores ---------- */
  (function crmLive() {
    var roots = document.querySelectorAll('[data-crm]');
    if (!roots.length) return;
    var STAGES = ['Nuevo', 'Contactado', 'Cotizado', 'Ganado'];
    var PILL = ['bg-gray-100 text-gray-700', 'bg-tint text-brand', 'bg-sky-100 text-sky-800', 'bg-emerald-100 text-emerald-800'];
    var TONES = ['bg-tint text-brand', 'bg-emerald-100 text-emerald-800', 'bg-amber-100 text-amber-800', 'bg-sky-100 text-sky-800', 'bg-gray-100 text-gray-700'];
    var POOL = [['Mateo Salinas', 'Estudio Contable MS', 'Chile', 'Chat'], ['Paula Vega', 'Centro Lumina', 'Ecuador', 'Web'],
      ['Javier Castro', 'Distribuidora Maule', 'Chile', 'Referido'], ['Isidora León', 'Taller Sur', 'Perú', 'Chat'],
      ['Tomás Aguirre', 'Tienda Alto', 'México', 'Web'], ['Daniela Pino', 'Clínica Vita', 'Colombia', 'Chat']];
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var nf = new Intl.NumberFormat('es-CL');
    var PILL_BASE = 'crm-pill text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ';

    function rowHTML(l, stage, tone) {
      var ini = l[0].split(' ').slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
      return '<li class="crm-row flex items-center gap-3 px-3 py-2.5" data-stage="' + stage + '"><span class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ' + TONES[tone % 5] + '">' + ini + '</span>' +
        '<div class="min-w-0 flex-1"><p class="text-[13px] font-bold text-gray-900 truncate">' + l[0] + '</p><p class="text-[11px] text-gray-500 truncate">' + l[1] + ' · ' + l[2] + '</p></div>' +
        '<span class="hidden sm:inline text-[11px] font-semibold text-gray-500 shrink-0">' + l[3] + '</span>' +
        '<span class="' + PILL_BASE + PILL[stage] + '">' + STAGES[stage] + '</span></li>';
    }

    roots.forEach(function (root, idx) {
      var list = root.querySelector('[data-crm-list]');
      var toast = root.querySelector('[data-crm-toast]');
      var toastText = root.querySelector('[data-crm-toast-text]');
      var max = parseInt(root.getAttribute('data-crm-max'), 10) || 5;
      var counters = root.querySelectorAll('[data-crm-count]');
      var kpis = {}, kv = {};
      root.querySelectorAll('[data-crm-kpi]').forEach(function (e) { var k = e.getAttribute('data-crm-kpi'); kpis[k] = e; kv[k] = parseInt(e.textContent, 10) || 0; });
      var pool = POOL.slice(idx % POOL.length).concat(POOL.slice(0, idx % POOL.length));
      var step = 0, tone = 5, timer = null, toastTimer = null, onScreen = false;

      function rows() { return Array.prototype.filter.call(list.children, function (r) { return !r.classList.contains('crm-out'); }); }
      function counts() {
        var c = [0, 0, 0, 0];
        rows().forEach(function (r) { c[+r.getAttribute('data-stage')]++; });
        counters.forEach(function (el) { el.textContent = c[+el.getAttribute('data-crm-count')]; });
      }
      function bump(k) {
        var el = kpis[k]; if (!el) return;
        kv[k]++; el.textContent = nf.format(kv[k]);
        el.classList.remove('crm-pop'); void el.offsetWidth; el.classList.add('crm-pop');
      }
      function say(txt) {
        if (!toast) return;
        toastText.textContent = txt; toast.classList.add('show');
        clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2300);
      }
      function addLead() {
        var l = pool.shift(); pool.push(l);
        var tmp = document.createElement('ul'); tmp.innerHTML = rowHTML(l, 0, tone++);
        var li = tmp.firstChild; li.classList.add('crm-in');
        list.insertBefore(li, list.firstChild);
        bump('leads'); say('Nuevo lead · ' + l[0] + ' · vía ' + l[3]);
        var all = rows();
        if (all.length > max) {
          var last = all[all.length - 1]; last.classList.add('crm-out');
          setTimeout(function () { if (last.parentNode) last.parentNode.removeChild(last); counts(); }, 380);
        }
        counts();
      }
      function advance() {
        var cand = rows().filter(function (r) { return +r.getAttribute('data-stage') < 3 && !r.classList.contains('crm-in'); });
        if (!cand.length) cand = rows().filter(function (r) { return +r.getAttribute('data-stage') < 3; });
        if (!cand.length) return;
        var r = cand[cand.length - 1], s = +r.getAttribute('data-stage') + 1, pill = r.querySelector('.crm-pill');
        r.setAttribute('data-stage', s);
        pill.className = PILL_BASE + 'crm-pop ' + PILL[s]; pill.textContent = STAGES[s];
        if (s === 2) bump('cot');
        if (s === 3) { bump('won'); r.classList.remove('crm-win'); void r.offsetWidth; r.classList.add('crm-win'); say('¡Proyecto ganado!'); }
        counts();
      }
      function tick() { if (step % 3 === 0) addLead(); else advance(); step++; }
      function start() { if (!timer && onScreen && !document.hidden) timer = setInterval(tick, 2600); }
      function stop() { clearInterval(timer); timer = null; }

      counts();
      if (reduce) return; // sin movimiento: se queda el estado inicial
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; if (onScreen) start(); else stop(); }, { threshold: 0.25 }).observe(root);
      }
      document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    });
  })();

  /* ---------- Flecha "volver arriba" ---------- */
  (function toTop() {
    var btn = document.createElement('button');
    btn.id = 'toTop'; btn.type = 'button'; btn.setAttribute('aria-label', 'Volver arriba'); btn.title = 'Volver arriba';
    btn.className = 'fixed right-4 z-40 w-12 h-12 rounded-full bg-white text-brand border border-gray-200 shadow-xl flex items-center justify-center opacity-0 pointer-events-none translate-y-2 transition duration-300 hover:bg-tint';
    btn.innerHTML = '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(btn);
    var shown = false, ticking = false;
    function update() {
      ticking = false;
      var show = (window.pageYOffset || document.documentElement.scrollTop) > 700;
      if (show === shown) return;
      shown = show;
      btn.classList.toggle('opacity-0', !show); btn.classList.toggle('pointer-events-none', !show); btn.classList.toggle('translate-y-2', !show);
      btn.tabIndex = show ? 0 : -1;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    btn.addEventListener('click', function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      track('back_to_top', { page: location.pathname });
    });
    btn.tabIndex = -1; update();
  })();

  // Barra inferior móvil: se oculta cuando la sección de contacto está a la vista
  var bar = document.getElementById('stickyBar');
  var contact = document.getElementById('contacto');
  if (bar && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      bar.classList.toggle('translate-y-full', en[0].isIntersecting);
      document.documentElement.classList.toggle('bar-hidden', en[0].isIntersecting);
    }, { threshold: 0.15 }).observe(contact);
  }

  // Menú hamburguesa (móvil)
  var menuBtn = document.getElementById('menuBtn');
  var menu = document.getElementById('mobileMenu');
  if (menuBtn && menu) {
    function setMenu(open) {
      menu.classList.toggle('hidden', !open);
      document.getElementById('iconOpen').classList.toggle('hidden', open);
      document.getElementById('iconClose').classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    menuBtn.addEventListener('click', function () { setMenu(menu.classList.contains('hidden')); track('menu_toggle'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }
})();
