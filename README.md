# stratafactory.cl

Sitio comercial estático, mobile first y GEO/SEO first. Sin dependencias.

- `site/content.mjs`: todo el contenido (servicios, rubros, países, FAQ). **Regla editorial: no mostrar precios de Strata Factory.**
- `site/*.mjs`: generador (home, páginas internas, calculadora, JSON-LD, sitemap, robots, `llms.txt`).
- `site/static/`: CSS, JS (formulario → Google Sheet → WhatsApp, calculadora), fuentes e imágenes.
- `public/`: salida generada que publica Vercel (`outputDirectory`).

```bash
npm run build   # regenera /public
```

Leads: cada formulario hace POST al Apps Script de `docs/leads-google-sheet.gs` (hoja «Strata Leads») y abre WhatsApp con el mensaje armado. Las columnas no cambiaron.
