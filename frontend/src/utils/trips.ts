import type { TripData } from '../types';

export type SavedTripRecord = {
  id: string;
  name: string;
  timestamp: number;
  data: TripData;
};

const SAVED_TRIPS_KEY = 'savedTrips';
const AUTOSAVE_KEY = 'tripcraft_autosave';

const makeId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `trip_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
};

export const tripTitle = (trip?: Partial<TripData> | null) => {
  if (!trip) return 'Untitled trip';
  return trip.destination || 'Untitled trip';
};

export const tripDays = (trip?: Partial<TripData> | null) => {
  if (!trip) return 0;
  return trip.days || trip.dailyItinerary?.length || 0;
};

export const readSavedTrips = (): SavedTripRecord[] => {
  try {
    const raw = localStorage.getItem(SAVED_TRIPS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];

    if (!Array.isArray(parsed)) return [];

    return parsed
      .map((entry: any) => {
        const data = entry.data || entry.tripData;
        if (!data) return null;

        const timestamp =
          typeof entry.timestamp === 'number'
            ? entry.timestamp
            : entry.savedAt
              ? Date.parse(entry.savedAt)
              : Date.now();

        return {
          id: entry.id || makeId(),
          name: entry.name || tripTitle(data),
          timestamp: Number.isFinite(timestamp) ? timestamp : Date.now(),
          data,
        };
      })
      .filter(Boolean)
      .sort((a: SavedTripRecord, b: SavedTripRecord) => b.timestamp - a.timestamp);
  } catch {
    return [];
  }
};

export const writeSavedTrips = (trips: SavedTripRecord[]) => {
  localStorage.setItem(SAVED_TRIPS_KEY, JSON.stringify(trips));
};

export const saveTrip = (trip: TripData, existingId?: string, customName?: string) => {
  const trips = readSavedTrips();
  const id = existingId || makeId();
  const record: SavedTripRecord = {
    id,
    name: customName || trips.find((item) => item.id === id)?.name || tripTitle(trip),
    timestamp: Date.now(),
    data: trip,
  };

  writeSavedTrips([record, ...trips.filter((item) => item.id !== id)]);
  return record;
};

export const getSavedTrip = (id: string) => readSavedTrips().find((trip) => trip.id === id);

export const deleteSavedTrip = (id: string) => {
  writeSavedTrips(readSavedTrips().filter((trip) => trip.id !== id));
};

export const renameSavedTrip = (id: string, name: string) => {
  writeSavedTrips(readSavedTrips().map((trip) => (trip.id === id ? { ...trip, name } : trip)));
};

export const autosaveTrip = (trip: TripData) => {
  localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ data: trip, timestamp: Date.now() }));
};

export const readAutosave = () => {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.data ? parsed : null;
  } catch {
    return null;
  }
};

export const tripToPlainText = (trip: TripData) => {
  const currency = trip.budgetBreakdown?.currency || 'USD';
  const days = trip.dailyItinerary || [];

  return [
    `${tripTitle(trip)} - ${tripDays(trip)} day itinerary`,
    '',
    trip.summary || '',
    '',
    'Daily plan',
    ...days.flatMap((day, index) => [
      `Day ${day.day || index + 1} - ${day.date || 'Flexible date'}`,
      ...(day.activities || []).map(
        (activity) =>
          `  - ${activity.time || 'Flexible'}: ${activity.activity} at ${activity.location || 'TBD'} (${activity.duration || 'duration TBD'}, ${currency} ${activity.estimatedCost || 0})`,
      ),
      '',
    ]),
    'Budget',
    `Estimated total: ${currency} ${trip.budgetBreakdown?.totalEstimated || 0}`,
    ...Object.entries(trip.budgetBreakdown?.breakdown || {}).map(([key, value]) => `  - ${key}: ${currency} ${value}`),
  ].join('\n');
};

export const createShareUrl = (trip: TripData) => {
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(trip))));
  return `${window.location.origin}/plan?data=${encoded}`;
};

export const parseSharedTrip = (value: string) => {
  return JSON.parse(decodeURIComponent(escape(atob(value)))) as TripData;
};
