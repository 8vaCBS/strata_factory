import { page, ctaWA, faqHTML, faqNode, crumbsHTML, abs } from '../lib/layout.mjs';
import { articleNode } from '../lib/schema.mjs';
import { waCalcHTML, manualCalcHTML, testHTML } from '../content/tools.mjs';

const toolHero = (crumbs, h1, answer) => `<section class="bg-ink text-white"><div class="wrap pt-7 md:pt-12 pb-10 md:pb-14">${crumbsHTML(crumbs, true)}<h1 class="h-hero2 max-w-4xl">${h1}</h1><p class="lead mt-5 text-slate-200">${answer}</p></div></section>`;
const webApp = (name, path, desc) => ({ '@type': 'WebApplication', name, url: abs(path), description: desc, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'es-CL', offers: { '@type': 'Offer', price: 0, priceCurrency: 'CLP' }, provider: { '@id': abs('/#org') } });

export function toolPages() {
  const out = [];
  {
    const path = '/herramientas/calculadora-whatsapp-api';
    const crumbs = [['Inicio', '/'], ['Herramientas', path], ['Calculadora WhatsApp API', path]];
    const faqs = [
      ['¿Cómo se calcula el costo?', 'Mensajes de servicio = conversaciones × mensajes por conversación. Se descuentan los 1.000 gratis al mes por número, se suman los avisos de utilidad y se multiplica por la tarifa del país. El escenario consolidado usa 2,5 mensajes por conversación.'],
      ['¿Por qué 2,5 mensajes por conversación?', 'Es el valor del agente consolidado del escenario modelado por Strata Factory. Tu resultado real depende de cómo está diseñado tu bot.']
    ];
    const body = `${toolHero(crumbs, 'Calculadora del costo de WhatsApp Business API (octubre de 2026)', 'Desde el 1 de octubre de 2026 Meta cobra los mensajes de servicio, con 1.000 gratis al mes por número. Elige tu país y mueve los controles para ver cuánto pagas hoy y cuánto podrías ahorrar al consolidar respuestas.')}
<section class="sec"><div class="wrap grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-16 items-start"><div class="bg-white rounded-2xl p-5 md:p-8 shadow-sm border border-slate-200">${waCalcHTML(false)}</div>
<div><h2 class="h-md">Cómo leer el resultado</h2><p class="mt-4 text-lg">El costo sube con el número de burbujas que envía tu bot, no con el de conversaciones. Por eso en Perú, Argentina y Chile el ahorro por consolidar respuestas es el más alto de la región. En Colombia la tarifa es baja y el mayor ahorro está en otro lado.</p>
<p class="mt-4"><a class="font-semibold text-brand underline underline-offset-4" href="/guias/whatsapp-api-costos-2026">Leer la guía de costos 2026</a></p>
<div class="mt-8">${faqHTML(faqs, true)}</div></div></div></section>`;
    out.push({ file: 'herramientas/calculadora-whatsapp-api.html', html: page({ path, title: 'Calculadora del costo de WhatsApp API 2026 por país | Strata Factory', description: 'Calcula cuánto pagas por WhatsApp Business API desde el 1 de octubre de 2026 y cuánto ahorras al consolidar mensajes. Tarifas por país de Latinoamérica.', need: 'finops', intro: 'Hola Strata Factory, usé la calculadora de WhatsApp API.', crumbs, jsonld: [webApp('Calculadora del costo de WhatsApp Business API', path, 'Estima el costo anual de mensajes de servicio de WhatsApp Business API por país y el ahorro al consolidar respuestas.'), faqNode(faqs)], body }) });
  }
  {
    const path = '/herramientas/calculadora-costo-manual';
    const crumbs = [['Inicio', '/'], ['Herramientas', path], ['Calculadora costo manual', path]];
    const body = `${toolHero(crumbs, 'Calculadora del costo de una tarea manual repetitiva', 'Ingresa cuánto tiempo dedica tu equipo a una tarea repetitiva (responder consultas, digitar, conciliar, coordinar). El costo mensual sale de tus datos; el ahorro depende del escenario que elijas.')}
<section class="sec"><div class="wrap grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-16 items-start"><div class="bg-white rounded-2xl p-5 md:p-8 shadow-sm border border-slate-200">${manualCalcHTML()}</div>
<div><h2 class="h-md">Qué hacer con este número</h2><p class="mt-4 text-lg">Es un punto de partida. Para convertirlo en un caso de negocio hay que medir la línea base real: horas, errores y tiempos de respuesta. Eso es lo primero que hacemos en el <a class="underline font-semibold" href="/servicios/diagnostico-roi-ia">diagnóstico de ROI</a>.</p></div></div></section>`;
    out.push({ file: 'herramientas/calculadora-costo-manual.html', html: page({ path, title: 'Calculadora del costo de tareas manuales | Strata Factory', description: 'Calcula cuánto le cuesta a tu empresa una tarea manual repetitiva y evalúa un escenario de ahorro con tus propios números.', need: 'diagnostico', intro: 'Hola Strata Factory, usé la calculadora de costo manual.', crumbs, jsonld: [webApp('Calculadora del costo de tareas manuales', path, 'Calcula el costo mensual de una tarea manual repetitiva a partir de personas, horas y costo por hora.')], body }) });
  }
  {
    const path = '/herramientas/test-piloto-ia';
    const crumbs = [['Inicio', '/'], ['Herramientas', path], ['Test: ¿por qué falló tu piloto?', path]];
    const body = `${toolHero(crumbs, 'Test: ¿por qué falló tu piloto de IA?', 'Cuatro preguntas, dos minutos. Te decimos cuál es el mejor primer paso para llevar tu piloto a producción: rescate, conexión con tu ERP, cumplimiento, control de costos, capacitación o un diagnóstico de ROI.')}
<section class="sec"><div class="wrap max-w-3xl">${testHTML()}</div></section>`;
    out.push({ file: 'herramientas/test-piloto-ia.html', html: page({ path, title: 'Test: ¿por qué falló tu piloto de IA? | Strata Factory', description: 'Cuatro preguntas para saber cuál es el mejor primer paso con tu piloto de IA: rescate, ERP, cumplimiento, costos, capacitación o diagnóstico.', need: 'diagnostico', intro: 'Hola Strata Factory, hice el test de pilotos de IA.', crumbs, jsonld: [webApp('Test: ¿por qué falló tu piloto de IA?', path, 'Test de cuatro preguntas que recomienda el mejor primer paso para un piloto de IA estancado.')], body }) });
  }
  return out;
}

const CASES = [
  {
    slug: 'inmobiliaria', name: 'Postventa inmobiliaria', need: 'postventa',
    title: 'IA para postventa inmobiliaria: observaciones, contratistas y actas | Strata Factory',
    desc: 'Cómo automatizar la postventa inmobiliaria con IA: observaciones por WhatsApp, asignación a contratistas con plazo y acta digital con respaldo. Caso de aplicación de Strata Factory.',
    h1: 'Postventa inmobiliaria con IA: observaciones, contratistas y actas con respaldo',
    answer: 'La postventa inmobiliaria se ordena con un asistente de IA en WhatsApp que recibe las observaciones del propietario, las clasifica por especialidad, asigna al contratista con un plazo definido y cierra con un acta digital firmada. Todo queda registrado y auditable.',
    problem: 'En el periodo post-entrega, las solicitudes llegan dispersas en correos y planillas desactualizadas, y los contratistas ejecutan reparaciones sin registro fotográfico ni respaldo formal.',
    consequence: 'Retrasos en la liberación de garantías y fricción legal ante reclamos sin respaldo.',
    arch: [['Recepción con IA', 'El propietario envía fotos por WhatsApp. La IA clasifica la especialidad de la falla.'], ['Asignación con plazo', 'Se notifica al contratista con un plazo (SLA) definido contractualmente.'], ['Cierre con respaldo', 'Firma digital de conformidad y almacenamiento auditable de cada acta.']],
    metrics: [['Tiempo de resolución', 'Tiempo entre la observación y el cierre de la reparación, por observación.', 'Registro de tickets y actas'], ['Trazabilidad documental', 'Porcentaje de observaciones con foto, responsable, plazo y acta de cierre.', 'Auditoría del registro']],
    faqs: [['¿Qué sistemas se integran?', 'WhatsApp para el propietario y el sistema o planilla donde hoy gestionas garantías. Se confirma en el diagnóstico.'], ['¿Cómo se respalda legalmente el cierre?', 'Cada observación queda con fotos, fecha, responsable y firma digital de conformidad, en un registro consultable.']],
    related: [['Producto: Strata Postventa & Garantías', '/productos#postventa'], ['Cumplimiento y Shadow AI', '/servicios/cumplimiento-ia-shadow-ai']]
  },
  {
    slug: 'ecommerce', name: 'E-commerce y retail', need: 'inventario',
    title: 'IA para e-commerce: inventario sincronizado y despachos automatizados | Strata Factory',
    desc: 'Cómo evitar ventas sin stock sincronizando canales, ERP y operadores logísticos por API, con un agente de WhatsApp que informa el estado de cada despacho.',
    h1: 'E-commerce con IA: inventario sincronizado y consultas de despacho automatizadas',
    answer: 'Se evitan las ventas sin stock conectando por API tus canales de venta, ERP y operadores logísticos: cada venta descuenta stock en todos los canales, un modelo alerta el reabastecimiento y un agente de WhatsApp informa el estado de cada despacho.',
    problem: 'Las empresas que venden en varios canales (Shopify, MercadoLibre, Falabella, tiendas físicas y WhatsApp) sufren descalces de stock: compras de productos agotados, cancelaciones, penalizaciones de marketplaces y un equipo respondiendo «¿dónde está mi pedido?».',
    consequence: 'Reembolsos, envíos urgentes para cubrir errores y peor calificación en tiendas digitales. El monto depende de tu operación y se mide en el diagnóstico.',
    arch: [['Stock en tiempo real', 'Cada venta descuenta el stock en todos los canales conectados.'], ['Predicción de quiebres', 'Un modelo analiza la rotación para alertar el reabastecimiento antes de llegar a cero.'], ['Agente de despacho 24/7', 'Un agente en WhatsApp consulta la API del operador logístico e informa el estado al cliente.']],
    metrics: [['Ventas sin stock', 'Órdenes canceladas o reembolsadas por falta de stock, por mes.', 'Reporte de órdenes por canal'], ['Tickets de despacho', 'Consultas de estado de envío que llegan a agentes humanos.', 'Registro del helpdesk o WhatsApp']],
    faqs: [['¿Con qué plataformas se integra?', 'Con las más usadas en Chile (Shopify, MercadoLibre, ERPs y operadores como Chilexpress, Starken o Blue Express) en la medida en que tengan API. Lo validamos en el diagnóstico.'], ['¿Reemplaza a mi equipo de soporte?', 'No: el agente resuelve las consultas de estado y deriva a una persona los casos que requieren criterio.']],
    related: [['IA conectada a tu ERP', '/servicios/integracion-erp-mcp'], ['FinOps de WhatsApp API', '/servicios/finops-whatsapp-api']]
  },
  {
    slug: 'salud', name: 'Salud, estética y servicios', need: 'whatsapp-ia',
    title: 'IA para salud y estética: agenda y comisiones automáticas | Strata Factory',
    desc: 'Agente de IA en WhatsApp que agenda citas, confirma asistencia, rellena cupos cancelados y liquida honorarios por profesional sin planillas.',
    h1: 'Agendamiento con IA y comisiones automáticas para salud, estética y consultoría',
    answer: 'Un agente de IA en WhatsApp agenda citas, confirma asistencia y ofrece cupos cancelados a la lista de espera, mientras el sistema registra las atenciones efectivas y emite la liquidación mensual de honorarios por profesional.',
    problem: 'Los centros de salud, clínicas estéticas y firmas de consultoría pierden horas facturables por inasistencias y dedican tiempo administrativo a conciliar cuántas sesiones realizó cada profesional para calcular comisiones.',
    consequence: 'Horas profesionales no facturadas y fricción interna por errores en el pago de comisiones. Tu tasa real de inasistencia se mide en el diagnóstico.',
    arch: [['Agendamiento con IA', 'El paciente coordina fecha, hora y especialista por WhatsApp conversando de forma natural.'], ['Confirmación y relleno', 'Si alguien cancela, la IA ofrece ese cupo a personas en lista de espera.'], ['Liquidación automática', 'Se registran las atenciones efectivas y se emite el informe mensual por profesional.']],
    metrics: [['Tasa de asistencia', 'Citas atendidas sobre citas agendadas, antes y después.', 'Agenda o software médico'], ['Horas de liquidación', 'Horas dedicadas cada mes a calcular comisiones.', 'Registro interno de administración']],
    faqs: [['¿Funciona con mi software de agenda?', 'Se conecta a calendarios, CRM o software médico que tengan API o integración. Lo confirmamos en el diagnóstico.'], ['¿Cómo se calculan las comisiones?', 'Con las reglas que ya usas (por atención, por procedimiento o porcentaje). Las reglas se configuran y quedan documentadas.'], ['¿Qué pasa con los datos de salud?', 'Se diseña con privacidad por diseño: consentimiento trazable, filtros de datos personales y registro auditable. Revisa el <a class="underline" href="/servicios/cumplimiento-ia-shadow-ai">sprint de cumplimiento</a>.']],
    related: [['Cumplimiento y Shadow AI', '/servicios/cumplimiento-ia-shadow-ai'], ['Operación de IA administrada', '/servicios/operacion-ia-administrada']]
  }
];

export function casePages() {
  return CASES.map((c) => {
    const path = `/casos/${c.slug}`;
    const crumbs = [['Inicio', '/'], ['Casos', path], [c.name, path]];
    const others = CASES.filter((x) => x.slug !== c.slug);
    const body = `
<section class="bg-ink text-white"><div class="wrap pt-7 md:pt-12 pb-10 md:pb-16">${crumbsHTML(crumbs, true)}<h1 class="h-hero2 max-w-4xl">${c.h1}</h1><p class="lead mt-5 text-slate-200">${c.answer}</p><div class="mt-7">${ctaWA('Consultar este caso por WhatsApp', { need: c.need, intro: `Hola Strata Factory, quiero evaluar el caso de ${c.name.toLowerCase()}.`, loc: 'caso-hero' })}</div></div></section>
<section class="sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><h2 class="h-md">El problema operativo</h2><div class="max-w-2xl"><p class="text-lg">${c.problem}</p><p class="mt-3"><strong>Consecuencia:</strong> ${c.consequence}</p></div></div></section>
<section class="bg-mist sec"><div class="wrap"><h2 class="h-md">La arquitectura de la solución</h2><ol class="mt-7 grid md:grid-cols-3 gap-6">${c.arch.map(([t, d], i) => `<li class="border-t-4 border-brand pt-3"><span class="font-display font-black text-3xl text-brand leading-none">${i + 1}</span><h3 class="mt-2 text-lg">${t}</h3><p class="mt-1.5 text-slate2">${d}</p></li>`).join('')}</ol></div></section>
<section class="sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><div><h2 class="h-md">Cómo medimos el resultado</h2><p class="mt-3 text-slate2">No publicamos porcentajes genéricos: fijamos una línea base en tu operación y comparamos contra ella tras el despliegue.</p></div>
<ul class="grid gap-4 max-w-2xl">${c.metrics.map(([n, d, s]) => `<li class="border-l-[6px] border-brand pl-4"><p class="font-display font-bold text-lg">${n}</p><p>${d}</p><p class="text-sm text-slate2">Fuente de datos: ${s}.</p></li>`).join('')}</ul></div></section>
<section class="bg-mist sec"><div class="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-8 lg:gap-16"><h2 class="h-md">Preguntas frecuentes</h2><div>${faqHTML(c.faqs, true)}</div></div></section>
<section class="sec"><div class="wrap"><h2 class="h-md">Servicios relacionados y otros casos</h2><ul class="mt-4 grid sm:grid-cols-2 gap-x-10 border-t border-slate-300">${[...c.related, ...others.map((o) => [`Caso: ${o.name}`, `/casos/${o.slug}`])].map(([n, p]) => `<li><a class="block py-3.5 border-b border-slate-300 font-semibold hover:text-brand" href="${p}">${n}</a></li>`).join('')}</ul></div></section>`;
    return { file: `casos/${c.slug}.html`, html: page({ path, title: c.title, description: c.desc, type: 'article', need: c.need, intro: `Hola Strata Factory, quiero evaluar el caso de ${c.name.toLowerCase()}.`, crumbs, jsonld: [articleNode({ path, headline: c.h1, description: c.answer, datePublished: '2026-11-28' }), faqNode(c.faqs)], body }) };
  });
}

export function privacidad() {
  const sec = (t, b) => `<h2 class="h-md mt-9">${t}</h2><div class="mt-3 prose-s">${b}</div>`;
  const crumbs = [['Inicio', '/'], ['Política de privacidad', '/privacidad']];
  const body = `<section class="sec"><div class="wrap max-w-3xl">${crumbsHTML(crumbs)}<h1 class="h-lg">Política de privacidad</h1>
<p class="mt-4 text-lg">Explicamos qué datos recopilamos cuando nos contactas desde este sitio, para qué los usamos y cómo puedes pedirnos acceder a ellos, corregirlos o eliminarlos.</p><p class="mt-2 text-sm text-slate2">Última actualización: 28 de noviembre de 2026</p>
${sec('Quién es responsable', '<p>Strata Factory, con base en Santiago, Chile. Puedes contactarnos en <a class="underline" href="mailto:contacto@stratafactory.cl">contacto@stratafactory.cl</a>.</p>')}
${sec('Qué datos recopilamos', '<ul class="list-disc pl-5 space-y-2"><li>Los que nos entregas en el formulario previo a WhatsApp: nombre, número de WhatsApp, correo, qué necesitas, tu país y, si quieres, un detalle de tu proceso.</li><li>Datos de origen de la visita: página desde la que llegaste, sitio de referencia y parámetros de campañas (UTM), para saber qué canal nos trajo tu consulta.</li><li>Datos de navegación agregados, mediante Google Analytics, para medir visitas y uso del sitio.</li></ul>')}
${sec('Para qué los usamos', '<p>Solo para responder tu solicitud, contactarte por WhatsApp o correo y, si decides trabajar con nosotros, gestionar esa relación comercial. No vendemos tus datos.</p>')}
${sec('Con quién los compartimos', '<p>Usamos proveedores que tratan datos por encargo nuestro:</p><ul class="list-disc pl-5 space-y-2 mt-2"><li>Google: almacenamiento de las solicitudes (Google Sheets y Apps Script) y analítica web (Google Analytics).</li><li>WhatsApp (Meta): cuando continúas la conversación por ese canal, aplican también sus propias condiciones.</li><li>Vercel: alojamiento del sitio.</li></ul><p>Estos servicios pueden procesar datos fuera de Chile.</p>')}
${sec('Cuánto tiempo los conservamos', '<p>Solo el tiempo necesario para responder tu solicitud y gestionar una eventual relación comercial. Puedes pedir su eliminación en cualquier momento.</p>')}
${sec('Tus derechos', '<p>Puedes pedirnos acceder a tus datos, rectificarlos, eliminarlos u oponerte a su uso, conforme a la normativa chilena de protección de datos personales. Escríbenos a <a class="underline" href="mailto:contacto@stratafactory.cl">contacto@stratafactory.cl</a> indicando tu nombre y el número o correo que nos entregaste; respondemos tu solicitud por el mismo medio.</p>')}
${sec('Cookies y analítica', '<p>Google Analytics puede usar cookies para medir el uso del sitio de forma agregada. Puedes bloquearlas desde la configuración de tu navegador sin perder acceso al contenido.</p>')}
${sec('Cambios en esta política', '<p>Si la modificamos, publicaremos la versión nueva en esta página con su fecha de actualización.</p>')}
</div></section>`;
  return { file: 'privacidad.html', html: page({ path: '/privacidad', title: 'Política de privacidad | Strata Factory', description: 'Qué datos recopila Strata Factory desde este sitio, para qué los usa y cómo ejercer tus derechos de acceso, rectificación y eliminación.', crumbs, noContact: true, body }) };
}

export function notFound() {
  const body = `<section class="sec"><div class="wrap max-w-3xl"><h1 class="h-lg">No encontramos esa página</h1><p class="lead mt-4 text-slate2">Es posible que la dirección haya cambiado. Estas son las páginas principales:</p><ul class="mt-6 grid gap-1 text-lg">${[['Inicio', '/'], ['Servicios y precios', '/servicios'], ['Industrias', '/industrias'], ['Países', '/paises'], ['Calculadora de WhatsApp API', '/herramientas/calculadora-whatsapp-api']].map(([n, p]) => `<li><a class="inline-flex min-h-[44px] items-center underline font-semibold text-brand" href="${p}">${n}</a></li>`).join('')}</ul></div></section>`;
  return { file: '404.html', html: page({ path: '/404', title: 'Página no encontrada | Strata Factory', description: 'La página que buscas no existe o cambió de dirección.', noindex: true, noContact: true, body }) };
}
