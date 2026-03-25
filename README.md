# Geospatial Logistics Dashboard

Interactive map dashboard built with React, TypeScript, and Leaflet. Visualizes logistics data (warehouses, vehicles, delivery zones) loaded from a mock API as GeoJSON.

## Quick Start

### Backend (Mock API)

```bash
cd server
npm install
npm run dev
```

Server runs on http://localhost:3001

### Frontend

```bash
npm install
npm run dev
```

App runs on http://localhost:5173

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/markers` | Warehouses, vehicles, and pickup points as GeoJSON Points |
| `GET /api/polygons` | Delivery zones, restricted areas as GeoJSON Polygons |
| `GET /api/all-geojson` | Combined FeatureCollection |

## GeoJSON Structure

All responses follow the [GeoJSON specification](https://geojson.org/):

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": { "type": "Point", "coordinates": [-46.63, -23.55] },
      "properties": { "name": "...", "type": "warehouse", "status": "active" }
    }
  ]
}
```

## Architecture

- **Frontend:** React 18 + TypeScript + Vite + React Leaflet + MUI
- **Backend:** Express mock API serving static GeoJSON
- **Map tiles:** OpenStreetMap
- **State:** React useState in Dashboard component, props down

```
src/
  components/
    Map/       — MapView, MarkersLayer, PolygonsLayer, MapEventsHandler
    Sidebar/   — Sidebar, LayerToggleControl, InfoPanel
  services/    — Axios API client
  types/       — GeoJSON type definitions
  pages/       — Dashboard (main page)
server/
  src/
    data/      — Mock GeoJSON data
    routes/    — Express route handlers
```

## Features

- Full-screen interactive map centered on São Paulo
- Colored markers by type (warehouses, vehicles, pickup points)
- Polygons with hover highlight and click selection
- Layer toggle controls (markers/polygons ON/OFF)
- Sidebar info panel showing selected feature details
- Click map to see coordinates and add custom markers
- Loading and error states for API calls
