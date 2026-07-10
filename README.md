# gis-dashboard-maplibre

Dashboard GIS con **MapLibre GL JS** + API Express de capas GeoJSON.

## Stack

- Astro (UI)
- MapLibre GL JS
- Express: `GET /api/layers`, `GET /api/layers/:id/geojson`

## Uso

```bash
cd api && npm install && npm run dev   # :4343
cd .. && npm install && npm run dev    # front
```

Capas demo en `api/data/*.geojson` (municipios, rutas, zonas).

## Licencia

MIT
