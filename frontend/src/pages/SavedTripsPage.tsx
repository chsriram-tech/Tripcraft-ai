import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEdit3, FiMapPin, FiPlus, FiTrash2 } from 'react-icons/fi';
import { deleteSavedTrip, readSavedTrips, renameSavedTrip, SavedTripRecord, tripDays, tripTitle } from '../utils/trips';

export const SavedTripsPage = () => {
  const navigate = useNavigate();
  const [trips, setTrips] = useState<SavedTripRecord[]>([]);

  const refresh = () => setTrips(readSavedTrips());

  useEffect(() => {
    refresh();
  }, []);

  const deleteTrip = (id: string) => {
    if (!window.confirm('Delete this saved trip?')) return;
    deleteSavedTrip(id);
    refresh();
  };

  const renameTrip = (trip: SavedTripRecord) => {
    const name = window.prompt('Trip name', trip.name);
    if (!name?.trim()) return;
    renameSavedTrip(trip.id, name.trim());
    refresh();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-teal-700 dark:text-teal-300">Local sessions</p>
          <h1 className="mt-1 text-3xl font-bold">Saved trips</h1>
          <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">Trips saved in this browser are available for viewing, renaming, and deleting.</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/plan')}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
        >
          <FiPlus aria-hidden="true" />
          Plan new trip
        </button>
      </div>

      {trips.length === 0 ? (
        <section className="mt-8 rounded-3xl border border-dashed border-zinc-300 bg-white p-10 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <FiMapPin className="mx-auto text-4xl text-teal-600" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold">No saved trips yet</h2>
          <p className="mx-auto mt-2 max-w-xl text-zinc-600 dark:text-zinc-400">Generate a trip, press Save, and it will show up here for quick access later.</p>
          <button
            type="button"
            onClick={() => navigate('/plan')}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
          >
            <FiPlus aria-hidden="true" />
            Create first trip
          </button>
        </section>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {trips.map((trip) => (
            <article key={trip.id} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm text-zinc-500">{new Date(trip.timestamp).toLocaleString()}</p>
                  <h2 className="mt-2 truncate text-xl font-bold">{trip.name || tripTitle(trip.data)}</h2>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {tripTitle(trip.data)} - {tripDays(trip.data)} days - {trip.data.budgetBreakdown?.currency || 'USD'} {trip.data.budgetBreakdown?.totalEstimated || 0}
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-400/15 dark:text-teal-200">
                  <FiMapPin aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 line-clamp-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{trip.data.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => navigate(`/trip/${trip.id}`)}
                  className="rounded-2xl bg-zinc-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950"
                >
                  Open
                </button>
                <button
                  type="button"
                  onClick={() => renameTrip(trip)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 px-3 py-2 text-sm font-medium hover:border-teal-300 dark:border-zinc-800"
                >
                  <FiEdit3 aria-hidden="true" />
                  Rename
                </button>
                <button
                  type="button"
                  onClick={() => deleteTrip(trip.id)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                >
                  <FiTrash2 aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
