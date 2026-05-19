# Chicken Farm System

Full-stack farm management system for chicken farms.

## Stack

- Backend: Django REST Framework
- Development database: SQLite
- Frontend: React, Vite, Tailwind CSS
- Future sensor support: HTTP ingestion first, MQTT/WebSockets later

## Backend

```powershell
cd backend
python manage.py runserver
```

Useful endpoints:

- `GET /api/health/`
- `GET /api/farms/`
- `GET /api/houses/`
- `GET /api/sensors/devices/`
- `GET /api/sensors/readings/`

## Frontend

Node/npm was not available in the current shell while scaffolding. After installing Node.js:

```powershell
cd frontend
npm install
npm run dev
```

## First Modules

- Farms and houses
- Sensor devices and readings
- Placeholder Django apps for flocks, daily operations, inventory, health, sales, finance, tasks, alerts, and reports
