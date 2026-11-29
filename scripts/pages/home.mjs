import { page, ctaWA, faqHTML, faqNode, waHref, WA_ICON, esc } from '../lib/layout.mjs';
import { serviceNode } from '../lib/schema.mjs';
import { SERVICES } from '../content/services.mjs';
import { PAINS, INDUSTRIES, COUNTRIES, HOME_FAQS, SRC } from '../content/data.mjs';
import { waCalcHTML } from '../content/tools.mjs';

const money = (s) => `<span class="font-semibold">${s}</span>`;

export function home() {
  const capas = [
    ['Equipo habilitado', 'Capacitación con relator en vivo, sobre tus propios procesos.', '/servicios/capacitacion-ia-equipos'],
    ['Cumplimiento y gobernanza', 'Entorno controlado, filtros de datos personales y bitácoras auditables.', '/servicios/cumplimiento-ia-shadow-ai'],
    ['Costos de IA y WhatsApp', 'Menos mensajes entregados, modelos bien enrutados, alertas de gasto.', '/servicios/finops-whatsapp-api'],
    ['Agentes en producción', 'Flujos deterministas y control humano en las excepciones. Operados cada mes.', '/servicios/rescate-pilotos-ia'],
    ['Contexto: tu ERP, tu facturación, tus datos', 'Conexión por API oficial o MCP, con permisos mínimos y sin migrar.', '/servicios/integracion-erp-mcp']
  ];
  const estratos = capas.map(([t, d, h]) => `<a class="estrato" href="${h}" data-track="capa_click" data-loc="hero"><b>${t}</b><span>${d}</span></a>`).join('');

  const pains = PAINS.map((p) => `<article class="fila bg-white p-5 md:p-7 grid md:grid-cols-[12.5rem_1fr] gap-3 md:gap-8" id="${p.id}">
    <p class="fila-n${String(p.n).length > 4 ? " fila-n-s" : ""}" aria-hidden="true">${p.n}</p>
    <div>
      <h3 class="h-md">${p.q}</h3>
      <p class="mt-2.5"><span class="sr-only">${p.n} </span>${p.stat}</p>
      <p class="text-sm text-slate2 mt-1">Fuente: ${p.src}.</p>
      <p class="mt-3"><strong>Lo que hacemos:</strong> ${p.a}</p>
      <a href="${p.href}" data-track="pain_click" data-loc="${p.id}" class="inline-flex items-center min-h-[44px] mt-1 font-semibold text-brand underline underline-offset-4 hover:text-brand-dark">${p.cta}</a>
    </div>
  </article>`).join('\n');

  const s = (slug) => SERVICES.find((x) => x.slug === slug);
  const ruta = `<ol class="mt-10 grid gap-0 border-t border-slate-300">
    <li class="grid grid-cols-[3rem_1fr] md:grid-cols-[4.5rem_1fr_16rem] gap-x-4 gap-y-2 py-6 border-b border-slate-300">
      <span class="font-display font-black text-4xl md:text-5xl text-brand leading-none">1</span>
      <div><h3 class="h-md"><a class="hover:text-brand" href="/servicios/diagnostico-roi-ia">Mides: Diagnóstico de ROI</a></h3><p class="mt-1.5 text-slate2">7 a 10 días hábiles. Línea base, pilotos, ERP y caso de negocio a 90 días. Conversación inicial de 15 minutos sin costo.</p></div>
      <p class="col-start-2 md:col-start-3 md:text-right">${money('Desde $590.000 + IVA')}<br><span class="text-sm text-slate2">100% descontable si contratas implementación en 60 días</span></p>
    </li>
    <li class="grid grid-cols-[3rem_1fr] md:grid-cols-[4.5rem_1fr_16rem] gap-x-4 gap-y-2 py-6 border-b border-slate-300">
      <span class="font-display font-black text-4xl md:text-5xl text-brand leading-none">2</span>
      <div><h3 class="h-md">Intervienes: Sprints cerrados de 2 a 6 semanas</h3>
        <ul class="mt-2 grid sm:grid-cols-2 gap-x-6 text-slate2">
          <li><a class="inline-block py-1.5 underline underline-offset-2 hover:text-brand" href="/servicios/rescate-pilotos-ia">Rescate de pilotos</a></li>
          <li><a class="inline-block py-1.5 underline underline-offset-2 hover:text-brand" href="/servicios/integracion-erp-mcp">IA conectada a tu ERP</a></li>
          <li><a class="inline-block py-1.5 underline underline-offset-2 hover:text-brand" href="/servicios/cumplimiento-ia-shadow-ai">Cumplimiento y Shadow AI</a></li>
          <li><a class="inline-block py-1.5 underline underline-offset-2 hover:text-brand" href="/servicios/finops-whatsapp-api">FinOps de WhatsApp API</a></li>
        </ul></div>
      <p class="col-start-2 md:col-start-3 md:text-right">${money('Desde $2.900.000 + IVA')}<br><span class="text-sm text-slate2">Alcance, plazo y precio por escrito</span></p>
    </li>
    <li class="grid grid-cols-[3rem_1fr] md:grid-cols-[4.5rem_1fr_16rem] gap-x-4 gap-y-2 py-6 border-b border-slate-300">
      <span class="font-display font-black text-4xl md:text-5xl text-brand leading-none">3</span>
      <div><h3 class="h-md"><a class="hover:text-brand" href="/servicios/operacion-ia-administrada">Operas: IA administrada cada mes</a></h3><p class="mt-1.5 text-slate2">Monitoreo 24/7, parches de API, evaluaciones mensuales y reporte de costo por resultado.</p></div>
      <p class="col-start-2 md:col-start-3 md:text-right">${money('Desde $490.000/mes + IVA')}<br><span class="text-sm text-slate2">Modelos y mensajes de Meta, al costo</span></p>
    </li>
  </ol>
  <p class="mt-6 text-slate2 max-w-2xl">En paralelo: <a class="underline font-semibold hover:text-brand" href="/servicios/capacitacion-ia-equipos">capacitación de equipos</a> (talleres con relator en vivo, desde $2.400.000 + IVA) y <a class="underline font-semibold hover:text-brand" href="/productos">productos</a> para postventa, conciliación de documentos y control de WhatsApp.</p>`;

  const inds = INDUSTRIES.map((i) => `<li><a class="flex items-center justify-between gap-3 min-h-[56px] py-3 border-b border-slate-300 hover:text-brand" href="/industrias#${i.id}" data-track="industria_click" data-loc="${i.id}"><span class="font-semibold">${i.name}</span><span aria-hidden="true" class="text-brand text-xl">+</span></a></li>`).join('');

  const paises = COUNTRIES.filter((c) => c.primary).map((c) => `<li class="py-5 border-b border-slate-300 grid md:grid-cols-[9rem_1fr_auto] gap-x-6 gap-y-1 items-baseline">
    <h3 class="h-md">${c.name}</h3><p class="text-slate2">${c.hook}</p><a class="font-semibold text-brand underline underline-offset-4 inline-flex items-center min-h-[44px]" href="/paises#${c.id}">Ver ${c.name}</a></li>`).join('');

  const body = `
<section class="bg-ink text-white overflow-hidden">
  <div class="wrap pt-9 md:pt-20 pb-14 md:pb-24 grid lg:grid-cols-[1.08fr_.92fr] gap-10 lg:gap-16 items-end">
    <div>
      <h1 class="h-xl">Tu IA se quedó en piloto. La llevamos a producción y medimos el retorno.</h1>
      <p class="lead mt-5 text-slate-200">Strata Factory es una firma de ingeniería de IA operativa en Santiago. Conectamos agentes a tu ERP y a WhatsApp, cumplimos las leyes de datos y controlamos el costo, para medianas empresas y pymes de Chile y Latinoamérica.</p>
      <div class="mt-7 flex flex-col sm:flex-row gap-3">
        ${ctaWA('Cotizar por WhatsApp', { need: 'diagnostico', intro: 'Hola Strata Factory, quiero cotizar un proyecto de IA.', loc: 'hero' })}
        <a class="btn-line text-white" href="/herramientas/calculadora-whatsapp-api" data-track="hero_calc">Calcular mi sobrecosto de WhatsApp</a>
      </div>
      <p class="mt-5 text-sm text-slate-300">Primera conversación de 15 minutos, sin costo. Precio y plazo cerrados por escrito.</p>
    </div>
    <div class="relative pt-10 lg:pt-12" aria-label="Las cinco capas de una IA que funciona en una empresa">
      <div class="estratos hero-estratos">
        <span class="testigo-tag">Diagnóstico: medimos el antes</span>
        <span class="testigo" aria-hidden="true"></span>
        ${estratos}
      </div>
    </div>
  </div>
</section>

<section class="sec" aria-labelledby="que-es">
  <div class="wrap grid md:grid-cols-[1fr_1.5fr] gap-8 md:gap-14">
    <h2 id="que-es" class="h-lg">Qué es Strata Factory</h2>
    <div class="prose-s text-lg">
      <p><strong>Strata Factory es una firma de ingeniería de IA operativa constituida en Chile.</strong> Hacemos cuatro cosas: medir el retorno real de tu IA, rescatar pilotos que no llegaron a producción, conectar agentes a tu ERP y facturación electrónica sin migrar software, y mantener bajo control el cumplimiento normativo y los costos, incluido el cobro de WhatsApp Business API de Meta.</p>
      <p>Trabajamos con precio y plazo cerrados por escrito para medianas empresas y pymes de Chile, México, Colombia, Perú, Ecuador, Costa Rica y Panamá. Cada acción de un agente queda en un registro auditable.</p>
    </div>
  </div>
</section>

<section class="bg-mist sec" id="dolores" aria-labelledby="dolores-h">
  <div class="wrap">
    <h2 id="dolores-h" class="h-lg max-w-3xl">Lo que las empresas nos piden en 2026</h2>
    <p class="lead mt-4 text-slate2">Dejaron de preguntar si probar IA. Preguntan cómo hacer que funcione, que cumpla la ley y que se note en el resultado.</p>
    <div class="mt-9 grid gap-3.5">${pains}</div>
    <p class="mt-5 text-xs text-slate2">Cifras de estudios publicados en 2026, recopiladas en el informe de mercado de Strata Factory. Fuentes al final de esta página.</p>
  </div>
</section>

<section class="sec" id="como-se-contrata" aria-labelledby="ruta-h">
  <div class="wrap">
    <h2 id="ruta-h" class="h-lg max-w-3xl">Cómo se contrata: mides, intervienes y operas</h2>
    <p class="lead mt-4 text-slate2">Empiezas por un paso pequeño con precio fijo. Si hay retorno, escalas.</p>
    ${ruta}
    <p class="mt-6"><a class="btn-red" href="/servicios#precios">Ver todos los precios</a></p>
  </div>
</section>

<section class="bg-mist sec" id="herramientas" aria-labelledby="herr-h">
  <div class="wrap grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-14 items-start">
    <div class="bg-white rounded-2xl p-5 md:p-8 shadow-sm border border-slate-200">
      <h2 id="herr-h" class="h-lg">¿Cuánto te cuesta WhatsApp desde octubre?</h2>
      <p class="mt-3 mb-6 text-slate2">Desde el 1 de octubre de 2026 Meta cobra los mensajes de servicio. Mueve los controles y mira tu cifra.</p>
      ${waCalcHTML(true)}
    </div>
    <div class="grid gap-4">
      <a href="/herramientas/test-piloto-ia" data-track="tool_click" data-loc="home-test" class="block bg-white border-l-[6px] border-brand p-6 hover:shadow-md transition-shadow">
        <h3 class="h-md">¿Por qué falló tu piloto de IA?</h3><p class="mt-2 text-slate2">Cuatro preguntas y te decimos cuál es el mejor primer paso.</p><span class="inline-block mt-3 font-semibold text-brand underline underline-offset-4">Hacer el test</span></a>
      <a href="/herramientas/calculadora-costo-manual" data-track="tool_click" data-loc="home-manual" class="block bg-white border-l-[6px] border-brand p-6 hover:shadow-md transition-shadow">
        <h3 class="h-md">¿Cuánto cuesta esa tarea manual?</h3><p class="mt-2 text-slate2">Personas, horas y costo por hora: el gasto mensual sale de tus datos.</p><span class="inline-block mt-3 font-semibold text-brand underline underline-offset-4">Usar la calculadora</span></a>
      <a href="/guias/ley-datos-personales-ia-chile" data-track="tool_click" data-loc="home-guia-ley" class="block bg-white border-l-[6px] border-brand p-6 hover:shadow-md transition-shadow">
        <h3 class="h-md">La Ley 21.719 y tu IA: qué hacer antes del 15 de octubre de 2027</h3><p class="mt-2 text-slate2">Guía con fechas verificadas y una lista de controles técnicos.</p><span class="inline-block mt-3 font-semibold text-brand underline underline-offset-4">Leer la guía</span></a>
    </div>
  </div>
</section>

<section class="sec" id="industrias" aria-labelledby="ind-h">
  <div class="wrap grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16">
    <div>
      <h2 id="ind-h" class="h-lg">Industrias donde la urgencia ya es real</h2>
      <p class="lead mt-4 text-slate2">El impacto medible aparece cuando se ataca un cuello de botella con alto volumen repetitivo y conexión directa a caja, margen o riesgo legal.</p>
      <div class="mt-7 grid gap-3">
        <a class="block border-l-[6px] border-brand pl-4 py-2 font-semibold hover:text-brand" href="/casos/inmobiliaria">Caso: postventa inmobiliaria con actas digitales</a>
        <a class="block border-l-[6px] border-brand pl-4 py-2 font-semibold hover:text-brand" href="/casos/ecommerce">Caso: e-commerce con inventario sincronizado</a>
        <a class="block border-l-[6px] border-brand pl-4 py-2 font-semibold hover:text-brand" href="/casos/salud">Caso: salud y servicios con agenda y comisiones</a>
      </div>
    </div>
    <ul class="border-t border-slate-300">${inds}</ul>
  </div>
</section>

<section class="bg-mist sec" id="paises" aria-labelledby="pais-h">
  <div class="wrap">
    <h2 id="pais-h" class="h-lg max-w-3xl">Un mensaje distinto para cada país</h2>
    <p class="lead mt-4 text-slate2">La ley, el ERP dominante y la tarifa de WhatsApp cambian de un mercado a otro. Por eso partimos por lo que más urge en el tuyo.</p>
    <ul class="mt-8 border-t border-slate-300">${paises}</ul>
    <p class="mt-6 text-slate2">También atendemos <a class="underline font-semibold hover:text-brand" href="/paises#ecuador">Ecuador</a>, <a class="underline font-semibold hover:text-brand" href="/paises#costa-rica">Costa Rica</a> y <a class="underline font-semibold hover:text-brand" href="/paises#panama">Panamá</a>, de forma remota.</p>
  </div>
</section>

<section class="sec" aria-labelledby="fin-h">
  <div class="wrap">
    <div class="border-l-[6px] border-brand pl-5 md:pl-8 py-2 max-w-4xl">
      <h2 id="fin-h" class="h-lg">Parte de tu proyecto puede estar cofinanciado</h2>
      <p class="lead mt-4 text-slate2">En Chile, CORFO PATI cofinancia hasta 60% para grupos de pymes y la franquicia SENCE puede financiar la capacitación con relator en vivo. También hay instrumentos en Perú, Colombia, Costa Rica y Uruguay.</p>
      <p class="mt-6"><a class="btn-red" href="/financiamiento" data-track="fin_click">Ver instrumentos y topes</a></p>
    </div>
  </div>
</section>

<section class="bg-ink text-white sec" aria-labelledby="medir-h">
  <div class="wrap grid md:grid-cols-[1fr_1.2fr] gap-8 md:gap-14 items-start">
    <h2 id="medir-h" class="h-lg">No prometemos ahorros: los medimos contigo</h2>
    <div class="prose-s text-slate-200 text-lg">
      <p>Antes de construir fijamos una línea base: horas, errores, tiempos de respuesta y costo mensual. Después medimos contra ella.</p>
      <p class="font-display font-bold text-white text-xl md:text-2xl leading-snug" style="font-stretch:105%">ROI a 12 meses = [(horas reasignadas × costo hora) + ahorro en errores, multas y tarifas de Meta + margen de ventas recuperadas − costo total a 12 meses] ÷ costo total a 12 meses</p>
      <p>Solo contamos las horas que de verdad se reasignan a tareas de valor. El costo total incluye implementación, operación, consumo de modelos y mensajes, y el tiempo de tu equipo.</p>
    </div>
  </div>
</section>

<section class="sec" id="faq" aria-labelledby="faq-h">
  <div class="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-8 lg:gap-16">
    <div><h2 id="faq-h" class="h-lg">Preguntas frecuentes</h2><p class="mt-4 text-slate2">Respuestas directas, con precios y fechas. ¿Falta algo? Escríbenos por WhatsApp.</p></div>
    <div>${faqHTML(HOME_FAQS, true)}</div>
  </div>
</section>

<section class="pb-14 md:pb-20" aria-label="Fuentes">
  <div class="wrap">
    <details class="text-sm text-slate2"><summary class="cursor-pointer font-semibold min-h-[44px] flex items-center">Fuentes de las cifras de esta página</summary>
      <ul class="mt-3 space-y-1.5 list-disc pl-5">
        ${['ey', 'cardinal', 'radioag', 'respond', 'az', 'sii144', 'bcn21850'].map((k) => `<li><a class="underline hover:text-brand" target="_blank" rel="noopener" href="${SRC[k][1]}">${SRC[k][0]}</a></li>`).join('')}
        <li>SAP Multi-Country Latinoamérica, IBM y Ponemon (Cost of a Data Breach 2026) y recopilaciones de estudios ejecutivos 2026, según el informe de mercado de Strata Factory (noviembre de 2026).</li>
      </ul></details>
  </div>
</section>`;

  const serviceNodes = SERVICES.map(serviceNode);
  return {
    file: 'index.html',
    html: page({
      path: '/',
      title: 'IA operativa para empresas en Chile y LATAM | Strata Factory',
      description: 'Llevamos tu IA de piloto a producción: agentes conectados a tu ERP y WhatsApp, cumplimiento de leyes de datos y control de costos. Precio y plazo cerrados. Santiago, Chile.',
      need: 'diagnostico',
      jsonld: [...serviceNodes, faqNode(HOME_FAQS)],
      body
    })
  };
}
