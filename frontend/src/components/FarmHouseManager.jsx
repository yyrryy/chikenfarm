import { useEffect, useMemo, useState } from 'react';
import { Building2, Loader2, Plus } from 'lucide-react';

import { api } from '../api';
import TextInput from './TextInput';

const emptyFarm = {
  name: '',
  location: '',
  owner_name: '',
  phone: '',
};

const emptyHouse = {
  farm: '',
  name: '',
  capacity: '',
  notes: '',
};

function FarmHouseManager({ onChanged }) {
  const [farms, setFarms] = useState([]);
  const [houses, setHouses] = useState([]);
  const [farmForm, setFarmForm] = useState(emptyFarm);
  const [houseForm, setHouseForm] = useState(emptyHouse);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState('');
  const [error, setError] = useState('');

  const activeFarmOptions = useMemo(() => farms.filter((farm) => farm.is_active), [farms]);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [farmsResponse, housesResponse] = await Promise.all([
        api.get('/farms/'),
        api.get('/houses/'),
      ]);
      setFarms(farmsResponse.data);
      setHouses(housesResponse.data);
      setHouseForm((current) => ({
        ...current,
        farm: current.farm || farmsResponse.data[0]?.id || '',
      }));
    } catch (requestError) {
      setError('Could not load farm data. Make sure the Django API is running on port 8010.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function createFarm(event) {
    event.preventDefault();
    setSaving('farm');
    setError('');
    try {
      await api.post('/farms/', farmForm);
      setFarmForm(emptyFarm);
      await loadData();
      onChanged?.();
    } catch (requestError) {
      setError('Could not create farm. Check the required fields and try again.');
    } finally {
      setSaving('');
    }
  }

  async function createHouse(event) {
    event.preventDefault();
    setSaving('house');
    setError('');
    try {
      await api.post('/houses/', {
        ...houseForm,
        capacity: Number(houseForm.capacity || 0),
      });
      setHouseForm((current) => ({ ...emptyHouse, farm: current.farm }));
      await loadData();
      onChanged?.();
    } catch (requestError) {
      setError('Could not create house. Choose a farm and check the house details.');
    } finally {
      setSaving('');
    }
  }

  return (
    <section className="grid gap-5 xl:grid-cols-[1fr_1.2fr]">
      <div className="rounded-md bg-white p-5 shadow-sm ring-1 ring-black/5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Farms & Houses</h2>
            <p className="text-sm text-black/60">Create the physical structure of the operation.</p>
          </div>
          {loading ? <Loader2 className="animate-spin text-farm-green" size={22} /> : null}
        </div>

        {error ? (
          <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {error}
          </p>
        ) : null}

        <form onSubmit={createFarm} className="mt-5 grid gap-3">
          <TextInput
            label="Farm name"
            required
            value={farmForm.name}
            onChange={(event) => setFarmForm({ ...farmForm, name: event.target.value })}
          />
          <TextInput
            label="Location"
            value={farmForm.location}
            onChange={(event) => setFarmForm({ ...farmForm, location: event.target.value })}
          />
          <TextInput
            label="Owner name"
            value={farmForm.owner_name}
            onChange={(event) => setFarmForm({ ...farmForm, owner_name: event.target.value })}
          />
          <TextInput
            label="Phone"
            value={farmForm.phone}
            onChange={(event) => setFarmForm({ ...farmForm, phone: event.target.value })}
          />
          <button
            type="submit"
            className="mt-1 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-farm-green px-4 font-semibold text-white transition hover:bg-farm-ink disabled:cursor-not-allowed disabled:opacity-60"
            disabled={saving === 'farm'}
          >
            <Plus size={18} />
            {saving === 'farm' ? 'Saving...' : 'Add farm'}
          </button>
        </form>

        <form onSubmit={createHouse} className="mt-8 grid gap-3 border-t border-black/10 pt-5">
          <label className="flex flex-col gap-1 text-sm font-medium text-black/70">
            Farm
            <select
              className="h-10 rounded-md border border-black/10 bg-white px-3 text-base outline-none transition focus:border-farm-green focus:ring-2 focus:ring-farm-green/20"
              required
              value={houseForm.farm}
              onChange={(event) => setHouseForm({ ...houseForm, farm: event.target.value })}
            >
              <option value="">Select farm</option>
              {activeFarmOptions.map((farm) => (
                <option key={farm.id} value={farm.id}>
                  {farm.name}
                </option>
              ))}
            </select>
          </label>
          <TextInput
            label="House name"
            required
            value={houseForm.name}
            onChange={(event) => setHouseForm({ ...houseForm, name: event.target.value })}
          />
          <TextInput
            label="Capacity"
            type="number"
            min="0"
            value={houseForm.capacity}
            onChange={(event) => setHouseForm({ ...houseForm, capacity: event.target.value })}
          />
          <TextInput
            label="Notes"
            value={houseForm.notes}
            onChange={(event) => setHouseForm({ ...houseForm, notes: event.target.value })}
          />
          <button
            type="submit"
            className="mt-1 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-farm-clay px-4 font-semibold text-white transition hover:bg-farm-ink disabled:cursor-not-allowed disabled:opacity-60"
            disabled={saving === 'house' || !activeFarmOptions.length}
          >
            <Plus size={18} />
            {saving === 'house' ? 'Saving...' : 'Add house'}
          </button>
        </form>
      </div>

      <div className="rounded-md bg-white p-5 shadow-sm ring-1 ring-black/5">
        <h2 className="text-xl font-bold">Current setup</h2>
        <div className="mt-4 grid gap-4">
          {farms.length ? (
            farms.map((farm) => {
              const farmHouses = houses.filter((house) => Number(house.farm) === farm.id);
              return (
                <article key={farm.id} className="rounded-md border border-black/10 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{farm.name}</h3>
                      <p className="text-sm text-black/60">{farm.location || 'No location yet'}</p>
                    </div>
                    <span className="rounded-md bg-farm-green/10 px-3 py-1 text-sm font-semibold text-farm-green">
                      {farmHouses.length} houses
                    </span>
                  </div>
                  <div className="mt-4 grid gap-2">
                    {farmHouses.length ? (
                      farmHouses.map((house) => (
                        <div
                          key={house.id}
                          className="flex items-center justify-between rounded-md bg-[#f7f5ee] px-3 py-2"
                        >
                          <span className="flex items-center gap-2 font-medium">
                            <Building2 size={17} />
                            {house.name}
                          </span>
                          <span className="text-sm text-black/60">Capacity {house.capacity}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-black/50">No houses registered for this farm yet.</p>
                    )}
                  </div>
                </article>
              );
            })
          ) : (
            <p className="rounded-md bg-[#f7f5ee] p-4 text-sm text-black/60">
              No farms yet. Add the first farm to begin.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default FarmHouseManager;
