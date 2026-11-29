# stratafactory.cl

Sitio estático, mobile first y GEO/SEO first. Sin dependencias.

- `site/content.mjs`: todo el contenido (servicios, casos, países, guías, FAQ). Fuente: deep research LATAM 2026–2027. **No incluir precios de Strata Factory.**
- `site/*.mjs`: generador (home, páginas internas, herramientas, JSON-LD, sitemap, robots, `llms.txt`).
- `site/static/`: CSS, JS (formulario → Google Sheet → WhatsApp, calculadora y tests), fuentes e imágenes.
- `public/`: salida generada que publica Vercel (`outputDirectory`). Se versiona para que el deploy no dependa de un build.

```bash
npm run build   # regenera /public
```

Leads: cada formulario hace POST al Apps Script de `docs/leads-google-sheet.gs` (hoja «Strata Leads») y abre WhatsApp con el mensaje armado. Las columnas no cambiaron.
