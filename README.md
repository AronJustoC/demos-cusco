# demos-site

Landings demo estáticas a partir de un JSON de leads.

```
npm install
LEADS_JSON=/ruta/absoluta/leads.json npm run build
```

- `INDEX=1` activa index/follow, sitemap y robots permisivo (por defecto noindex y `Disallow: /`).
- `SITE_URL=https://dominio` fija el canonical y el sitemap (default https://example.com).
- Los datos (leads*.json, data/*.json) no se versionan. Teléfonos/WhatsApp/mapsUrl nunca se escriben en el HTML.
