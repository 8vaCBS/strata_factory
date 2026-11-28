// Catálogo de servicios (fuente única para páginas, precios, JSON-LD y llms.txt).
// Precios: tomados del informe "Rediseño Estratégico Strata Factory LATAM" (nov 2026). Confirmar antes de cambiar.

export const REF_MODEL = 'Cifras de mercado: estudios publicados en 2026 recopilados en el informe de mercado de Strata Factory (noviembre de 2026).';

export const SERVICES = [
  {
    slug: 'diagnostico-roi-ia', code: 'L1', need: 'diagnostico',
    name: 'Diagnóstico de ROI, pilotos y brecha regulatoria',
    short: 'Medimos el antes, revisamos tus pilotos y tu ERP, y te entregamos un caso de negocio a 90 días.',
    title: 'Diagnóstico de ROI de IA en 7 a 10 días | Strata Factory',
    desc: 'Línea base medida, auditoría de pilotos y Shadow AI, mapa de tu ERP y caso de negocio a 90 días. Desde CLP 590.000 + IVA, 100% descontable si contratas implementación.',
    h1: 'Diagnóstico de ROI de IA: medimos el antes y te decimos qué hacer en 90 días',
    answer: 'El Diagnóstico de ROI de Strata Factory es un servicio de precio fijo que dura entre 7 y 10 días hábiles. Mide la línea base de un proceso (horas, errores, tiempos de respuesta y costo mensual), revisa tus pilotos de IA y el uso de IA no autorizada frente a la normativa de tu país, evalúa si tu ERP y tus datos están listos y entrega un caso de negocio a 90 días con presupuesto cerrado. Si contratas una implementación dentro de los 60 días siguientes, se descuenta el 100%.',
    who: [
      'Empresas que ya pagaron licencias, bots o pruebas de concepto de IA y no ven el retorno en su estado de resultados.',
      'Gerencias que deben decidir qué automatizar primero y con qué presupuesto.',
      'Empresas que necesitan ordenar el uso de IA de su equipo antes de que entre en vigor la ley de datos de su país.'
    ],
    deliver: [
      'Línea base auditada: horas, errores, tiempos de respuesta y costo mensual actual del proceso.',
      'Inventario de pilotos fallidos y de exposición a Shadow AI frente a la normativa local.',
      'Auditoría de factibilidad técnica del ERP o de las APIs, con la limpieza mínima necesaria sobre 50 registros reales.',
      'Caso de negocio a 90 días: presupuesto cerrado y costos variables estimados de modelos de IA y mensajería.'
    ],
    steps: [
      ['Conversación de 15 minutos', 'Sin costo. Confirmamos que el problema tiene volumen y que hay datos con los que trabajar.'],
      ['Medición', 'Registramos horas, errores y tiempos reales del proceso que más pesa. Sin línea base no hay forma honesta de probar un ahorro.'],
      ['Revisión técnica y regulatoria', 'Auditamos pilotos, uso de IA del equipo y la apertura de API de tu ERP.'],
      ['Informe y propuesta', 'Recibes los cuatro documentos y una propuesta con alcance, plazo y precio cerrados.']
    ],
    plazo: '7 a 10 días hábiles',
    precio: { clp: 'CLP 590.000 a 950.000 + IVA', usd: 'USD 650 a 1.000', lowClp: 590000, highClp: 950000, note: 'Pago único. Se descuenta 100% si contratas una implementación dentro de 60 días.' },
    measure: 'ROI a 12 meses (%) = [(horas liberadas reasignadas × costo hora de la empresa) + (ahorro en errores, multas y tarifas de Meta) + (margen bruto de ventas recuperadas) − costo total a 12 meses] ÷ costo total a 12 meses × 100. Solo contamos horas que efectivamente se reasignan a tareas de valor, no el ahorro teórico.',
    faqs: [
      ['¿Por qué el diagnóstico es pagado?', 'Porque entrega cuatro documentos que conservas aunque no trabajemos juntos, y porque un levantamiento gratuito atrae a empresas que aún no tienen sus datos en orden: en integraciones con ERP, entre 30% y 50% del tiempo de ingeniería se va en limpiar información antes de tocar la IA. La primera conversación de 15 minutos sí es sin costo.'],
      ['¿Se descuenta si contrato la implementación?', 'Sí. El monto completo del diagnóstico se descuenta si contratas una implementación dentro de los 60 días siguientes a la entrega.'],
      ['¿Sirve si no tengo ningún piloto de IA?', 'Sí. Medimos un proceso candidato, revisamos tus sistemas y definimos cuál debería ser el primer sprint.']
    ]
  },
  {
    slug: 'rescate-pilotos-ia', code: 'L2 · Sprint', need: 'diagnostico',
    name: 'Rescate de pilotos de IA',
    short: 'Llevamos a producción el chatbot o la automatización que se quedó a medio camino.',
    title: 'Rescate de pilotos de IA: de prueba de concepto a producción | Strata Factory',
    desc: 'Intervenimos chatbots erráticos y automatizaciones estancadas: lógica determinista, control humano en excepciones y evaluación continua. Desde CLP 2.900.000 + IVA.',
    h1: 'Rescate de pilotos de IA: lleva tu chatbot o automatización a producción',
    answer: 'El rescate de pilotos de Strata Factory interviene chatbots erráticos o automatizaciones estancadas y los lleva a producción en 2 a 4 semanas. Separa la lógica determinista (cálculos, reglas tributarias, validaciones) del razonamiento del modelo, agrega puntos de control humano para las excepciones y deja una suite de evaluación continua con 20 a 50 casos reales de fallo. Aplica a empresas que ya gastaron en licencias o pruebas de concepto y no ven retorno.',
    context: 'En Latinoamérica el 83% de las empresas sigue en fases iniciales de IA y solo el 5% reporta resultados significativos (EY, encuesta a 1.988 directivos de 18 países, julio de 2026). En México, el 57,3% de los establecimientos con más de 100 trabajadores no percibió impacto significativo en ventas por trabajador (Banxico, EMAER, septiembre de 2026). El mercado no necesita más pruebas de concepto: necesita rediseñar el proceso y medir.',
    who: [
      'Bots de WhatsApp que se equivocan con precios, stock o plazos.',
      'Automatizaciones que se cayeron cuando cambió una API o una regla de negocio.',
      'Pruebas de concepto aprobadas que nunca salieron a producción.'
    ],
    deliver: [
      'Diagnóstico técnico del piloto y causa raíz de las fallas.',
      'Rediseño del flujo: reglas deterministas para lo contable y validaciones; el modelo solo donde el caso varía.',
      'Puntos de control humano para las excepciones.',
      'Suite de evaluación continua con 20 a 50 casos reales de fallo.',
      'Medición contra la línea base y reporte de resultados.'
    ],
    steps: [
      ['Revisión del piloto', 'Leemos logs, prompts, integraciones y casos de fallo reales.'],
      ['Rediseño', 'Separamos lo que debe ser exacto de lo que puede razonar el modelo.'],
      ['Pruebas con tus casos', 'Armamos la suite de evaluación con errores reales de tu operación.'],
      ['Puesta en producción', 'Con control humano en excepciones y medición contra la línea base.']
    ],
    plazo: '2 a 4 semanas según el flujo',
    precio: { clp: 'Desde CLP 2.900.000 + IVA (Sprint Starter, hasta CLP 4.500.000)', usd: 'USD 3.200 a 4.800', lowClp: 2900000, highClp: 4500000, note: 'Pago 50% al inicio y 50% a la entrega con pruebas de aceptación.' },
    measure: 'Tasa de acierto sobre la suite de evaluación (antes y después), porcentaje de casos que requieren una persona y tiempo de respuesta, medidos contra la línea base.',
    faqs: [
      ['¿Cómo sé si mi piloto se puede rescatar?', 'Lo definimos antes de cotizar el sprint: si el proceso tiene volumen repetitivo, datos accesibles por API y un dueño interno, se rescata. Si no, te lo decimos y te mostramos qué falta.'],
      ['¿Reemplazan mi bot actual?', 'Primero evaluamos si conviene rescatar o reconstruir el flujo. Trabajamos sobre tu stack actual (WhatsApp, Google Workspace, tu ERP o CRM) sin forzar migraciones.'],
      ['¿Qué pasa después de la entrega?', 'Los modelos se degradan y las APIs cambian. Por eso ofrecemos <a class="underline" href="/servicios/operacion-ia-administrada">operación administrada</a> mensual, opcional.']
    ]
  },
  {
    slug: 'integracion-erp-mcp', code: 'L2 · Sprint', need: 'erp',
    name: 'IA conectada a tu ERP y facturación electrónica',
    short: 'Agentes que leen y escriben en tu ERP con permisos mínimos y registro completo, sin migrar software.',
    title: 'IA conectada a tu ERP y facturación electrónica (MCP) | Strata Factory',
    desc: 'Conectamos IA y WhatsApp a Defontana, Softland, Bsale, SAP Business One, Odoo, Siigo, Alegra o CONTPAQi por API oficial o MCP, con registro completo. Desde CLP 6.000.000 + IVA.',
    h1: 'IA conectada a tu ERP y a la facturación electrónica, sin migrar de software',
    answer: 'Conectamos IA y WhatsApp a tu ERP y a la facturación electrónica sin cambiar tu software. Usamos APIs oficiales o servidores MCP (Model Context Protocol) con un usuario técnico de privilegio mínimo y registro completo de cada acción, después de depurar el subconjunto crítico de datos maestros. La compatibilidad depende de la apertura de API de cada ERP y se valida en el diagnóstico.',
    context: 'El 73% de las organizaciones señala problemas de calidad o disponibilidad de datos como freno para capturar valor con IA, y el 79% ha sufrido resultados deficientes que provocaron reprocesos o retrasos (SAP Multi-Country Latinoamérica). Cuando la IA deja de redactar borradores y ejecuta operaciones, las inconsistencias se amplifican: por eso los cálculos contables y tributarios se resuelven con lógica determinista y no con el modelo.',
    who: [
      'Empresas con ERP local (Defontana, Softland, Bsale, Random, SAP Business One, Odoo, Siigo, Alegra, CONTPAQi) que quieren IA sin migrar.',
      'Distribuidoras y comercios cuyos pedidos entran por WhatsApp de vendedores y no pasan por el ERP.',
      'Equipos de finanzas que digitan facturas, guías y órdenes de compra a mano.'
    ],
    deliver: [
      'Conexión del ERP y de la facturación electrónica por API oficial o servidor MCP, con usuario técnico de privilegio mínimo.',
      'Depuración de datos maestros del subconjunto crítico (productos, clientes, precios).',
      'Registro completo de cada acción del agente, consultable.',
      'Bandeja de excepciones para validación humana antes de escribir en el ERP.',
      'Documentación de la integración y pruebas de aceptación.'
    ],
    steps: [
      ['Mapa de sistemas', 'Qué ERP, qué APIs y qué datos están disponibles.'],
      ['Datos maestros', 'Limpiamos solo el subconjunto que el agente necesita.'],
      ['Conexión con privilegio mínimo', 'API oficial o servidor MCP, con registro de cada acción.'],
      ['Pruebas con datos reales', 'Validamos cálculos y excepciones antes de operar.']
    ],
    plazo: '4 a 6 semanas',
    precio: { clp: 'CLP 6.000.000 a 11.500.000 + IVA (Sprint Core)', usd: 'USD 6.500 a 12.000', lowClp: 6000000, highClp: 11500000, note: 'Pago por hitos cerrados. Estructurable para postular a instrumentos como CORFO, ProInnóvate o PROCOMER (bases vigentes por convocatoria).' },
    measure: 'Documentos procesados sin digitación manual, errores de conciliación y horas administrativas por mes, medidos contra la línea base.',
    table: {
      head: ['País', 'ERP frecuentes', 'Facturación electrónica'],
      rows: [
        ['Chile', 'Defontana, Softland, Bsale, SAP Business One, Odoo, Random', 'SII (DTE)'],
        ['México', 'CONTPAQi, Alegra, SAP Business One, Odoo, NetSuite', 'SAT (CFDI 4.0)'],
        ['Colombia', 'Siigo, Alegra, World Office, SAP Business One, Odoo', 'DIAN (UBL, CUFE)'],
        ['Perú', 'SAP Business One, Odoo, ERPs locales', 'SUNAT (SIRE, CPE)'],
        ['Ecuador', 'Odoo, SAP Business One, ERPs locales', 'SRI (autorización electrónica)']
      ]
    },
    faqs: [
      ['¿Necesito cambiar mi ERP?', 'No. Conectamos por API oficial o MCP. Si tu ERP no tiene API abierta, lo vemos en el diagnóstico y proponemos una alternativa.'],
      ['¿Qué es MCP?', 'Model Context Protocol: un estándar para que un modelo de IA consulte y ejecute acciones en tus sistemas a través de un servidor controlado, con permisos acotados y registro.'],
      ['¿Puede el agente modificar datos contables por su cuenta?', 'No sin validación. Las escrituras pasan por una bandeja de excepciones con revisión humana, y los cálculos se hacen con lógica determinista.']
    ]
  },
  {
    slug: 'cumplimiento-ia-shadow-ai', code: 'L2 · Sprint', need: 'cumplimiento',
    name: 'Cumplimiento de IA y control de Shadow AI',
    short: 'Entorno controlado de IA, filtros de datos personales, flujos de derechos y bitácoras auditables.',
    title: 'Cumplimiento de IA y Shadow AI: Ley 21.719 y normas LATAM | Strata Factory',
    desc: 'Implementamos en tus sistemas los controles que las leyes de datos exigen a la IA: entorno controlado, filtros de datos personales, derechos ARCO y bitácoras. Desde CLP 6.000.000 + IVA.',
    h1: 'Cumplimiento de IA y Shadow AI: la ley en tus procesos, no solo en un PDF',
    answer: 'El sprint de cumplimiento operativo implementa en tus sistemas lo que las leyes de datos exigen a la IA: un entorno corporativo controlado con cláusulas de no entrenamiento, filtros que anonimizan datos personales antes de llamar a un modelo externo, flujos automáticos para solicitudes de derechos (acceso, rectificación, supresión, portabilidad) y bitácoras auditables de decisiones automatizadas con revisión humana. Entrega además una matriz de controles alineada a ISO/IEC 42001. Strata Factory implementa controles técnicos y trabaja con tu asesor legal; no entrega asesoría jurídica.',
    context: 'En 2026 la proporción de incidentes de seguridad vinculados a Shadow AI se duplicó hasta el 43%, y el 92% de las empresas atacadas en sus modelos de IA carecía de controles de acceso adecuados (IBM y Ponemon, Cost of a Data Breach 2026). En Colombia, el 82% de los trabajadores usa herramientas personales de IA en su trabajo y solo el 18% de las compañías tiene una estrategia integral (EY, Work Reimagined, con AWS y Strand Partners). El riesgo no está en la política escrita: está en los procesos.',
    who: [
      'Empresas cuyo equipo usa ChatGPT u otras herramientas personales con datos de clientes.',
      'Salud, finanzas, comercio y proveedores de minería que deben demostrar gobernanza de IA a mandantes o fiscalizadores.',
      'Empresas en Chile que deben llegar preparadas al 15 de octubre de 2027, fecha de entrada en vigencia de la Ley 21.719.'
    ],
    deliver: [
      'Inventario de agentes, herramientas de IA y flujos de datos personales.',
      'Entorno corporativo controlado de IA, con cláusulas de no entrenamiento y, para datos muy sensibles, opción de modelos locales o nube híbrida.',
      'Filtros de anonimización de datos personales antes de cualquier llamada externa.',
      'Flujos automáticos para solicitudes de derechos de los titulares.',
      'Bitácoras auditables de decisiones automatizadas, con revisión humana.',
      'Matriz de controles alineada a ISO/IEC 42001.'
    ],
    steps: [
      ['Inventario', 'Qué IA se usa, quién la usa y con qué datos.'],
      ['Entorno controlado', 'Un lugar aprobado donde el equipo sí puede usar IA.'],
      ['Controles técnicos', 'Filtros de datos personales, flujos de derechos y bitácoras.'],
      ['Matriz y evidencia', 'Documentación lista para fiscalización o auditoría de un mandante.']
    ],
    plazo: '4 a 6 semanas',
    precio: { clp: 'CLP 6.000.000 a 11.500.000 + IVA (Sprint Core)', usd: 'USD 6.500 a 12.000', lowClp: 6000000, highClp: 11500000, note: 'Pago por hitos cerrados. Elegible para instrumentos de cofinanciamiento según convocatoria.' },
    measure: 'Porcentaje de flujos de IA inventariados y controlados, tiempo de respuesta a solicitudes de derechos y cobertura de la bitácora de decisiones automatizadas.',
    table: {
      head: ['País', 'Norma', 'Qué toca a tu IA'],
      rows: [
        ['Chile', 'Ley 21.719, vigente desde el 15 de octubre de 2027 (multas de hasta 20.000 UTM)', 'Decisiones automatizadas (art. 8 bis), derechos de los titulares con plazo de 30 días corridos, datos sensibles como salud.'],
        ['Perú', 'Ley 31814 y D.S. 115-2025-PCM, vigentes desde enero de 2026', 'Reglamento de la ley de IA; referencia a la norma técnica NTP-ISO 42001.'],
        ['Colombia', 'Ley 1581 de 2012 y Circular Externa 002 de 2024 de la SIC', 'Tratamiento de datos personales en sistemas de IA; multas de hasta 2.000 SMMLV.'],
        ['Ecuador', 'Ley Orgánica de Protección de Datos Personales (LOPDP)', 'Multas de hasta 1% del volumen de negocios; primeras sanciones graves en diciembre de 2025.'],
        ['Panamá', 'Ley 81 de 2019', 'Art. 19 sobre decisiones automatizadas; notificación de incidentes en 72 horas.']
      ]
    },
    faqs: [
      ['¿Esto reemplaza a mi abogado?', 'No. Implementamos los controles técnicos que la norma exige; la interpretación jurídica la hace tu asesor legal.'],
      ['¿Qué pasa si no se puede usar ChatGPT?', 'Se define un entorno aprobado con cláusulas de no entrenamiento y filtros de datos personales, para que el equipo siga usando IA con control.'],
      ['¿Cuándo entra en vigencia la Ley 21.719?', 'El 15 de octubre de 2027, tras el aplazamiento aprobado por el Congreso el 17 de noviembre de 2026. Más detalle en <a class="underline" href="/guias/ley-datos-personales-ia-chile">nuestra guía</a>.']
    ]
  },
  {
    slug: 'finops-whatsapp-api', code: 'L2 · Sprint', need: 'finops',
    name: 'FinOps de WhatsApp API y modelos de IA',
    short: 'Bajamos tu factura de mensajes de Meta y de modelos de IA sin perder calidad de atención.',
    title: 'FinOps de WhatsApp API y IA: reduce tu factura | Strata Factory',
    desc: 'Desde el 1 de octubre de 2026 Meta cobra los mensajes de servicio. Consolidamos mensajes y optimizamos modelos de IA. Desde CLP 2.900.000 + IVA.',
    h1: 'FinOps de WhatsApp API y modelos de IA: baja tu factura sin perder calidad',
    answer: 'Desde el 1 de octubre de 2026 Meta cobra los mensajes de servicio de WhatsApp Business API, con 1.000 gratis al mes por número. Un bot que responde en 6 o 7 mensajes por consulta paga cada burbuja. El sprint de FinOps audita tu gasto en modelos de IA, infraestructura y mensajería e implementa, en 2 a 3 semanas, consolidación de mensajes, enrutamiento de modelos en cascada, caché de prompts y límites de tokens. En el escenario modelado por Strata Factory (3.000 conversaciones al mes), pasar de 7 a 2,5 mensajes por conversación reduce 61,4% la factura de mensajería de Meta.',
    context: 'En Chile, la tarifa de referencia para mensajes de servicio es de US$0,020 por mensaje una vez agotados los 1.000 gratuitos (Radio Agricultura, 2 de octubre de 2026). El modelo de ahorro anterior es ilustrativo: usa la tarifa por país y no incluye descuentos que Meta pueda aplicar. Calcula tu caso con la <a class="underline" href="/herramientas/calculadora-whatsapp-api">calculadora gratuita</a>.',
    who: [
      'Empresas con un bot de WhatsApp API que recibió una factura más alta en octubre o noviembre de 2026.',
      'Empresas que combinan WhatsApp con modelos de IA y no saben cuánto cuesta cada conversación resuelta.',
      'Operaciones en Perú, Chile y Argentina, donde la tarifa de Meta es de las más altas de la región.'
    ],
    deliver: [
      'Auditoría del gasto en modelos de IA, infraestructura y mensajería.',
      'Consolidación de mensajes por consulta para recortar burbujas entregadas.',
      'Enrutamiento de modelos en cascada, caché de prompts y límites de tokens.',
      'Procesamiento por lotes para cargas que no son urgentes.',
      'Tablero de costo por conversación resuelta y por documento procesado.'
    ],
    steps: [
      ['Auditoría de gasto', 'Facturas de Meta, de modelos y de infraestructura en una sola vista.'],
      ['Consolidación', 'Menos mensajes por consulta, sin perder claridad.'],
      ['Optimización de modelos', 'Modelo adecuado para cada tarea, con caché y límites.'],
      ['Alertas y medición', 'Costo por resultado y alerta si el gasto sube.']
    ],
    plazo: '2 a 3 semanas',
    precio: { clp: 'Desde CLP 2.900.000 + IVA (Sprint Starter, hasta CLP 4.500.000)', usd: 'USD 3.200 a 4.800', lowClp: 2900000, highClp: 4500000, note: 'Pago 50% al inicio y 50% a la entrega con pruebas de aceptación. El consumo de Meta y de modelos se factura aparte o directo al cliente.' },
    measure: 'Mensajes entregados por conversación, costo por conversación resuelta y costo mensual de modelos, medidos contra la línea base.',
    faqs: [
      ['¿Cuánto me cobra Meta por mensaje?', 'Depende del país y del tipo de mensaje. En Chile, la referencia es de US$0,020 por mensaje de servicio tras los 1.000 gratuitos al mes por número. Confirma siempre la tarifa vigente en la página oficial de Meta.'],
      ['¿Reducir mensajes empeora la atención?', 'No: consolidar significa responder con menos burbujas, no con menos información. Se mide la satisfacción y la tasa de resolución contra la línea base.'],
      ['¿Puedo hacerlo yo solo?', 'Sí, parte del ahorro viene de decisiones simples de diseño. La <a class="underline" href="/guias/whatsapp-api-costos-2026">guía de costos 2026</a> explica cómo.']
    ]
  },
  {
    slug: 'operacion-ia-administrada', code: 'L3', need: 'operacion',
    name: 'Operación de IA administrada (retainer)',
    short: 'Monitoreo, parches, alertas de gasto y reporte mensual de costo por resultado.',
    title: 'Operación de IA administrada: planes desde CLP 490.000/mes | Strata Factory',
    desc: 'Operamos tus agentes y automatizaciones: monitoreo 24/7, parches de API, evaluaciones mensuales contra degradación y reporte de costo por resultado. Desde CLP 490.000/mes + IVA.',
    h1: 'Operación de IA administrada: tus agentes monitoreados, medidos y al día',
    answer: 'Es la suscripción mensual con la que Strata Factory opera tus agentes y automatizaciones después de la entrega. Incluye monitoreo 24/7, parches cuando cambian las APIs de tu ERP o CRM, alertas de gasto, evaluaciones mensuales contra la degradación del modelo (drift) y un reporte ejecutivo mensual del costo por resultado de negocio (ticket resuelto, factura conciliada o pedido procesado). Hay tres planes, desde CLP 490.000 al mes + IVA. El consumo de modelos y los mensajes de Meta se traspasan al costo.',
    context: 'Una automatización entregada sin mantención suele degradarse en meses: los modelos cambian, las APIs de ERPs y CRMs se actualizan y las reglas de negocio evolucionan. La supervisión senior y la evaluación continua son el producto, no un costo eliminable.',
    who: [
      'Empresas que ya tienen agentes o automatizaciones en producción y no quieren que se degraden.',
      'Equipos sin ingenieros de IA propios que necesitan un responsable técnico.',
      'Gerencias que quieren ver el costo por resultado y no la factura de tokens.'
    ],
    deliver: [
      'Monitoreo 24/7 y alertas cuando el gasto supera entre 110% y 120% de la línea base.',
      'Parches ante cambios de API de tu ERP, CRM o WhatsApp.',
      'Evaluaciones mensuales contra casos reales para detectar degradación.',
      'Reporte ejecutivo mensual de costo por resultado de negocio.'
    ],
    steps: [
      ['Traspaso desde el sprint', 'La operación se pacta desde la entrega del proyecto.'],
      ['Monitoreo y alertas', 'Disponibilidad, errores y gasto.'],
      ['Evaluación mensual', 'Casos reales contra la línea base.'],
      ['Reporte a gerencia', 'Costo por resultado, no por token.']
    ],
    plazo: 'Mensual, con contrato mínimo de 6 meses en el plan Esencial',
    precio: { clp: 'Desde CLP 490.000/mes + IVA', usd: 'Desde USD 550/mes', lowClp: 490000, highClp: 2500000, note: 'Consumo de modelos y mensajes de Meta se traspasan al costo. Los desarrollos nuevos se cotizan aparte.' },
    measure: 'Disponibilidad, tasa de acierto en la evaluación mensual, costo por resultado de negocio y gasto contra la línea base.',
    table: {
      head: ['Plan', 'CLP + IVA / mes', 'USD / mes', 'Incluye'],
      rows: [
        ['Esencial', '490.000', '550', 'Monitoreo 24/7, parches de API, alertas de gasto, reporte mensual de salud y respuesta en 24 horas. Contrato mínimo de 6 meses.'],
        ['Operado (Core)', '1.100.000', '1.200', 'Todo lo anterior, más evaluaciones mensuales contra degradación, optimización FinOps y un microflujo nuevo al mes.'],
        ['Fractional Chief AI Ops', '2.500.000', '2.800', 'Programa multi-área, comité mensual con gerencia, gobernanza continua y respuesta prioritaria.']
      ]
    },
    faqs: [
      ['¿Por qué un plan mensual?', 'Porque los modelos y las APIs cambian. Sin operación, el sistema que entregamos se degrada y tu equipo vuelve al trabajo manual.'],
      ['¿Qué incluye el costo de modelos y Meta?', 'Se traspasa al costo real, sin margen, y lo ves en el reporte mensual.'],
      ['¿Puedo contratarlo sin haber hecho un sprint con ustedes?', 'Sí, después de una revisión técnica de lo que ya tienes en producción.']
    ]
  },
  {
    slug: 'capacitacion-ia-equipos', code: 'L4', need: 'capacitacion',
    name: 'Capacitación en IA aplicada para equipos',
    short: 'Talleres de 12 a 24 horas con relator en vivo, sobre tus propios procesos y datos.',
    title: 'Capacitación en IA para equipos con relator en vivo (SENCE) | Strata Factory',
    desc: 'Talleres prácticos de 12 a 24 horas por área, sobre los flujos reales de tu empresa. Pensados para la franquicia tributaria SENCE con un OTEC acreditado. Desde CLP 2.400.000 + IVA.',
    h1: 'Capacitación en IA aplicada: tu equipo trabajando sobre sus propios procesos',
    answer: 'Son talleres prácticos de 12 a 24 horas por área (Finanzas, Comercial B2B, Operaciones y Gerencia), con relator en vivo y trabajados sobre los flujos y datos reales de tu empresa. Cada taller termina con playbooks y una evaluación verificable de productividad. En Chile se diseñan para calzar con la franquicia tributaria SENCE, operando con un OTEC acreditado; la elegibilidad de cada curso la confirma el OTEC con SENCE.',
    context: 'Los equipos preparados para usar IA reportan un ROI de 89% frente a 65% en el resto, una diferencia de 24 puntos; solo el 20% de los colaboradores se siente co-creador del cambio y el 45% reporta que el tiempo ahorrado se llena con más tareas (recopilación de estudios ejecutivos 2026). Sin formación sobre procesos reales, las personas ingresan datos confidenciales en herramientas públicas o abandonan las automatizaciones. La Ley 21.850, publicada el 17 de octubre de 2026, reduce el tope anual de la franquicia SENCE de 1% a 0,7% de la planilla.',
    who: [
      'Equipos de finanzas, comercial B2B y operaciones que ya tienen herramientas de IA y no las usan.',
      'Gerencias que quieren reglas claras de uso de IA para todo el equipo.',
      'Empresas chilenas que buscan usar la franquicia tributaria SENCE en 2027.'
    ],
    deliver: [
      'Taller de 12 a 24 horas por área, con relator en vivo.',
      'Trabajo sobre procesos y datos reales de la empresa.',
      'Playbooks por área y reglas de uso seguro de IA.',
      'Evaluación verificable de productividad al cierre.'
    ],
    steps: [
      ['Selección del área', 'Elegimos el proceso con más horas repetitivas.'],
      ['Taller con relator', 'Sesiones en vivo trabajando con tus datos.'],
      ['Playbooks', 'Guías de uso por área, listas para el día siguiente.'],
      ['Evaluación', 'Medimos productividad y adopción.']
    ],
    plazo: '2 a 4 semanas',
    precio: { clp: 'CLP 2.400.000 a 4.200.000 + IVA', usd: 'USD 2.600 a 4.500', lowClp: 2400000, highClp: 4200000, note: 'En Chile, con financiamiento posible vía franquicia SENCE a través de un OTEC acreditado (80% de cobertura para remuneraciones de hasta 25 UTM y 50% en el tramo siguiente, según SENCE; confirma calendario y elegibilidad).' },
    measure: 'Horas semanales liberadas por persona, tareas que pasaron a un flujo con IA y evaluación de conocimiento antes y después.',
    faqs: [
      ['¿Funciona con SENCE?', 'Está diseñado para calzar con la franquicia tributaria. La elegibilidad la confirma el OTEC acreditado con el que operamos. La Ley 21.850 reduce el tope de 1% a 0,7% de la planilla; el calendario de aplicación es escalonado entre noviembre de 2026 y enero de 2027.'],
      ['¿Es un curso grabado?', 'No. Son talleres con relator en vivo y trabajo sobre tus procesos.'],
      ['¿Y fuera de Chile?', 'Se ofrece como programa corporativo; en otros países buscamos instrumentos de cofinanciamiento equivalentes. Revisa la página de <a class="underline" href="/financiamiento">financiamiento</a>.']
    ]
  }
];

export const PRODUCTS = [
  {
    id: 'postventa', name: 'Strata Postventa & Garantías', for: 'Inmobiliarias, constructoras y servicios técnicos',
    what: 'Aplicación multiempresa para recibir observaciones con fotos por WhatsApp, clasificarlas por especialidad con IA, asignar contratistas con plazo (SLA) y cerrar con acta digital firmada.',
    link: '/casos/inmobiliaria', linkText: 'Ver el caso de postventa'
  },
  {
    id: 'concilia', name: 'Strata Concilia DTE & Bancos', for: 'Distribución B2B, comercio y contabilidad',
    what: 'Cruce automático de órdenes de compra, guías de despacho, facturas electrónicas y cartolas bancarias, con bandeja de excepciones humanas antes de escribir en el ERP. Preparado para los nuevos datos de transporte exigidos por la Resolución 144 del SII, obligatorios desde el 1 de mayo de 2027.',
    link: '/servicios/integracion-erp-mcp', linkText: 'Ver integración con ERP'
  },
  {
    id: 'wa-finops', name: 'Strata WA-FinOps & Governance Proxy', for: 'Cualquier empresa con agentes en WhatsApp',
    what: 'Capa ligera entre WhatsApp Business API, los modelos de IA y tu CRM o ERP: consolida respuestas para reducir el cobro por mensaje, enruta modelos, enmascara datos personales (RUT, cédulas, tarjetas) y genera el registro auditable que exigen las leyes de datos.',
    link: '/servicios/finops-whatsapp-api', linkText: 'Ver FinOps de WhatsApp'
  }
];

export const byslug = (s) => SERVICES.find((x) => x.slug === s);
