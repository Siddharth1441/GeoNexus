# GeoNexus

AI-Powered Geospatial Intelligence Platform — enterprise-grade frontend for interactive maps, satellite analytics, and decision-support dashboards.

## Tech Stack

- React 19+
- Tailwind CSS v4
- React Router
- React Leaflet
- Axios
- Recharts
- Lucide React
- Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Pages

| Route | Page |
|-------|------|
| `/` | Landing page |
| `/dashboard` | Intelligence dashboard |
| `/maps` | Interactive maps |
| `/analytics` | Analytics overview |
| `/flood-monitoring` | Flood monitoring |
| `/wildfire-monitoring` | Wildfire monitoring |
| `/crop-health` | Crop health |
| `/weather` | Weather intelligence |
| `/predictions` | AI predictions |
| `/settings` | Settings |

## Environment

```env
VITE_API_URL=https://api.geonexus.io/v1
```

## Project Structure

```
src/
├── components/   # Reusable UI (Navbar, Sidebar, Map, Charts, Cards, Layout)
├── pages/        # Route pages
├── services/     # Axios API client
├── hooks/        # Custom hooks
├── context/      # Theme context
├── data/         # Mock data
└── routes/       # React Router config
```
