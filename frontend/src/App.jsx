import { useEffect, useState } from 'react';
import { Activity, Bell, Boxes, ClipboardList, Home, RadioTower } from 'lucide-react';

import { api } from './api';
import FarmHouseManager from './components/FarmHouseManager';
import ModuleCard from './components/ModuleCard';
import StatCard from './components/StatCard';

const modules = [
  { id: 'farms', name: 'Farms & Houses', icon: Home, value: 'Infrastructure' },
  { id: 'flocks', name: 'Flocks', icon: Activity, value: 'Bird lifecycle' },
  { id: 'operations', name: 'Daily Logs', icon: ClipboardList, value: 'Operations' },
  { id: 'inventory', name: 'Inventory', icon: Boxes, value: 'Feed and medicine' },
  { id: 'sensors', name: 'Sensors', icon: RadioTower, value: 'IoT readings' },
  { id: 'alerts', name: 'Alerts', icon: Bell, value: 'Thresholds' },
];

function PlaceholderFeature({ title }) {
  return (
    <section className="rounded-md bg-white p-6 shadow-sm ring-1 ring-black/5">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm text-black/60">
        This module is ready in the navigation. The next implementation pass can add its database
        models, API routes, and React forms.
      </p>
    </section>
  );
}

function App() {
  const [activeModule, setActiveModule] = useState('farms');
  const [summary, setSummary] = useState({
    farms: 0,
    houses: 0,
    sensors: 0,
  });
  const selectedModule = modules.find((module) => module.id === activeModule);

  async function refreshSummary() {
    try {
      const [farmsResponse, housesResponse, sensorsResponse] = await Promise.all([
        api.get('/farms/'),
        api.get('/houses/'),
        api.get('/sensors/devices/'),
      ]);
      setSummary({
        farms: farmsResponse.data.length,
        houses: housesResponse.data.length,
        sensors: sensorsResponse.data.length,
      });
    } catch (error) {
      setSummary((current) => current);
    }
  }

  useEffect(() => {
    refreshSummary();
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f5ee] text-farm-ink">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-6 py-8">
        <header className="flex flex-col gap-4 border-b border-black/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-farm-clay">
              Farm operations platform
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-5xl">Chicken Farm System</h1>
          </div>
          <a
            className="rounded-md bg-white px-4 py-3 shadow-sm ring-1 ring-black/5 transition hover:ring-farm-green"
            href="http://127.0.0.1:8010/api/health/"
            target="_blank"
            rel="noreferrer"
          >
            <p className="text-sm text-black/60">Backend API</p>
            <p className="font-semibold">http://127.0.0.1:8010/api/health/</p>
          </a>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <StatCard label="Active farms" value={summary.farms} detail="Registered operations" />
          <StatCard label="Houses" value={summary.houses} detail="Coops and production zones" />
          <StatCard label="Sensor devices" value={summary.sensors} detail="Connected data sources" />
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => (
            <ModuleCard
              key={module.id}
              {...module}
              active={activeModule === module.id}
              onClick={() => setActiveModule(module.id)}
            />
          ))}
        </section>

        {activeModule === 'farms' ? (
          <FarmHouseManager onChanged={refreshSummary} />
        ) : (
          <PlaceholderFeature title={selectedModule?.name || 'Module'} />
        )}
      </section>
    </main>
  );
}

export default App;
