import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  FiActivity,
  FiAlertTriangle,
  FiArrowDown,
  FiArrowUp,
  FiBookmark,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiCircle,
  FiClipboard,
  FiClock,
  FiCoffee,
  FiCompass,
  FiCopy,
  FiDollarSign,
  FiDownload,
  FiEdit3,
  FiGlobe,
  FiHeart,
  FiInfo,
  FiMapPin,
  FiMessageCircle,
  FiPackage,
  FiPhone,
  FiPlus,
  FiPrinter,
  FiRefreshCw,
  FiRotateCcw,
  FiSave,
  FiSearch,
  FiSend,
  FiShare2,
  FiShield,
  FiSliders,
  FiStar,
  FiTrash2,
  FiTruck,
  FiUsers,
  FiX,
  FiZap,
} from 'react-icons/fi';
import type { Activity, TripData } from '../types';
import { chatWithAI, generateTrip, refineTrip, searchPlaces } from '../services/api';
import {
  autosaveTrip,
  createShareUrl,
  getSavedTrip,
  parseSharedTrip,
  readAutosave,
  saveTrip,
  tripDays,
  tripTitle,
  tripToPlainText,
} from '../utils/trips';

const EXAMPLE_PROMPTS = [
  'I am planning a 6-day trip to Japan with friends. My budget is $1500. I enjoy photography, anime, local food, temples, and nature. Avoid crowded places and expensive restaurants.',
  'Plan a relaxing 4-day solo trip to Bali focused on beaches, yoga, cafes, and easy transport.',
  'Family trip to Rome for 5 days with two kids, budget-friendly, avoid too much walking.',
  'Adventure trip to Patagonia for 8 days with hiking, glacier views, wildlife, and simple lodges.',
  'Romantic weekend in Paris with art museums, neighborhood cafes, scenic walks, and moderate budget.',
];

const SMART_CHIPS = ['Adventure', 'Nature', 'Shopping', 'Luxury', 'Photography', 'Family', 'Solo', 'Backpacking', 'Beaches', 'Mountains'];

const REFINEMENTS = [
  ['reduce_budget', 'Reduce budget'],
  ['add_nightlife', 'Add nightlife'],
  ['add_adventure', 'Add adventure'],
  ['add_shopping', 'Add shopping'],
  ['add_beaches', 'Add beaches'],
  ['increase_relaxation', 'Increase relaxation'],
  ['reduce_walking', 'Reduce walking'],
  ['add_cafes', 'Add cafes'],
  ['add_photography_spots', 'Photo spots'],
];

const TEXT_REPAIRS: Array<[string, string]> = [
  ['\u00c3\u00a9', '\u00e9'],
  ['\u00c3\u00a8', '\u00e8'],
  ['\u00c3\u00aa', '\u00ea'],
  ['\u00c3\u00ad', '\u00ed'],
  ['\u00c3\u00b2', '\u00f2'],
  ['\u00c3\u00b3', '\u00f3'],
  ['\u00c3\u00ba', '\u00fa'],
  ['\u00c3\u00bc', '\u00fc'],
  ['\u00c3\u00a7', '\u00e7'],
  ['\u00c3\u00a0', '\u00e0'],
  ['\u00c3\u00a1', '\u00e1'],
  ['\u00c2\u00b0', '\u00b0'],
  ['\u00c2\u00a0', ' '],
  ['\u00e2\u201a\u00ac', '\u20ac'],
  ['\u00e2\u20ac\u2122', "'"],
  ['\u00e2\u20ac\u0153', '"'],
  ['\u00e2\u20ac\u009d', '"'],
];

type Preferences = {
  destination: string;
  days: string;
  budget: string;
  style: string;
  transportation: string;
  accommodation: string;
  food: string;
  accessibility: string;
  pace: string;
  group: string;
};

type ActivityDraft = {
  day: string;
  time: string;
  activity: string;
  location: string;
  duration: string;
  estimatedCost: string;
};

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
};

const defaultPreferences: Preferences = {
  destination: '',
  days: '',
  budget: '',
  style: '',
  transportation: '',
  accommodation: '',
  food: '',
  accessibility: '',
  pace: '',
  group: '',
};

const defaultActivityDraft: ActivityDraft = {
  day: '1',
  time: '',
  activity: '',
  location: '',
  duration: '',
  estimatedCost: '',
};

const safeClone = <T,>(value: T): T => {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
};

const repairText = (value: unknown): unknown => {
  if (typeof value === 'string') {
    return TEXT_REPAIRS.reduce((text, [bad, good]) => text.split(bad).join(good), value);
  }

  if (Array.isArray(value)) return value.map(repairText);

  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, repairText(entry)]));
  }

  return value;
};

const normalizeTrip = (trip: TripData) => {
  const normalized = repairText(safeClone(trip)) as TripData;
  normalized.dailyItinerary = (normalized.dailyItinerary || []).map((day, dayIndex) => ({
    ...day,
    day: day.day || dayIndex + 1,
    activities: (day.activities || []).map((activity, activityIndex) => ({
      ...activity,
      id: activity.id || `day-${dayIndex + 1}-activity-${activityIndex + 1}-${Date.now()}`,
      completed: Boolean(activity.completed),
      favorite: Boolean(activity.favorite),
    })),
  }));
  return normalized;
};

const money = (value = 0, currency = 'USD') =>
  new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const ratingLabel = (key: string) =>
  key
    .replace(/([A-Z])/g, ' $1')
    .replace(/Score|Rating/g, '')
    .replace(/^./, (char) => char.toUpperCase())
    .trim();

const buildPrompt = (prompt: string, preferences: Preferences) => {
  const additions = [
    preferences.destination && `Destination: ${preferences.destination}`,
    preferences.days && `Duration: ${preferences.days} days`,
    preferences.budget && `Budget: ${preferences.budget}`,
    preferences.style && `Travel style: ${preferences.style}`,
    preferences.transportation && `Transportation preference: ${preferences.transportation}`,
    preferences.accommodation && `Accommodation type: ${preferences.accommodation}`,
    preferences.food && `Food preference: ${preferences.food}`,
    preferences.accessibility && `Accessibility needs: ${preferences.accessibility}`,
    preferences.pace && `Travel pace: ${preferences.pace}`,
    preferences.group && `Group type: ${preferences.group}`,
  ].filter(Boolean);

  return [prompt.trim(), ...additions].filter(Boolean).join('\n');
};

export const TripPlanner = () => {
  const navigate = useNavigate();
  const params = useParams<{ id?: string }>();
  const [searchParams] = useSearchParams();
  const initialLoadRef = useRef(false);
  const requestRef = useRef<AbortController | null>(null);

  const [prompt, setPrompt] = useState('');
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [trip, setTrip] = useState<TripData | null>(null);
  const [savedId, setSavedId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState(1);
  const [activitySearch, setActivitySearch] = useState('');
  const [deletedActivity, setDeletedActivity] = useState<{ dayIndex: number; activity: Activity; index: number } | null>(null);
  const [packingInput, setPackingInput] = useState('');
  const [activityDraft, setActivityDraft] = useState<ActivityDraft>(defaultActivityDraft);
  const [notes, setNotes] = useState('');
  const [actualBudget, setActualBudget] = useState<Record<string, number>>({});
  const [placeQuery, setPlaceQuery] = useState('');
  const [placeResults, setPlaceResults] = useState<any[]>([]);
  const [placesLoading, setPlacesLoading] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    if (initialLoadRef.current) return;
    initialLoadRef.current = true;

    const shared = searchParams.get('data');
    const promptFromUrl = searchParams.get('prompt');
    const savedFromUrl = searchParams.get('saved') || params.id;

    if (shared) {
      try {
        const sharedTrip = normalizeTrip(parseSharedTrip(shared));
        setTrip(sharedTrip);
        setActiveDay(sharedTrip.dailyItinerary?.[0]?.day || 1);
        toast.success('Shared trip loaded');
      } catch {
        setError('That share link is invalid or too large to decode.');
      }
      return;
    }

    if (savedFromUrl) {
      const saved = getSavedTrip(savedFromUrl);
      if (saved) {
        const loadedTrip = normalizeTrip(saved.data);
        setTrip(loadedTrip);
        setSavedId(saved.id);
        setActiveDay(loadedTrip.dailyItinerary?.[0]?.day || 1);
      } else {
        setError('Saved trip not found. It may have been deleted from this browser.');
      }
      return;
    }

    if (promptFromUrl) {
      setPrompt(promptFromUrl);
      void handleGenerate(promptFromUrl, preferences);
      return;
    }

    const autosaved = readAutosave();
    if (autosaved?.data) {
      const restoredTrip = normalizeTrip(autosaved.data);
      setTrip(restoredTrip);
      setActiveDay(restoredTrip.dailyItinerary?.[0]?.day || 1);
      toast('Autosaved trip restored');
    }
  }, []);

  useEffect(() => {
    if (!trip) return;
    autosaveTrip(trip);
  }, [trip]);

  useEffect(() => {
    if (!trip?.budgetBreakdown?.breakdown) {
      setActualBudget({});
      return;
    }
    setActualBudget(Object.fromEntries(Object.entries(trip.budgetBreakdown.breakdown).map(([key, value]) => [key, Number(value) || 0])));
  }, [trip?.destination, trip?.budgetBreakdown?.totalEstimated]);

  const summary = useMemo(() => {
    if (!trip) return { total: 0, completed: 0, favorites: 0 };
    const activities = trip.dailyItinerary?.flatMap((day) => day.activities || []) || [];
    return {
      total: activities.length,
      completed: activities.filter((activity) => activity.completed).length,
      favorites: activities.filter((activity) => activity.favorite).length,
    };
  }, [trip]);

  const progress = summary.total ? Math.round((summary.completed / summary.total) * 100) : 0;
  const currency = trip?.budgetBreakdown?.currency || 'USD';

  async function handleGenerate(nextPrompt = prompt, nextPreferences = preferences) {
    const enrichedPrompt = buildPrompt(nextPrompt, nextPreferences);
    if (!enrichedPrompt.trim()) {
      setError('Add a prompt or fill in structured preferences first.');
      return;
    }

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;

    setLoading(true);
    setError(null);
    setDeletedActivity(null);

    try {
      const generated = normalizeTrip(await generateTrip(enrichedPrompt, { signal: controller.signal }));
      setTrip(generated);
      setSavedId(undefined);
      setActiveDay(generated.dailyItinerary?.[0]?.day || 1);
      setNotes('');
      navigate('/plan', { replace: true });
      toast.success('Itinerary generated');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate this trip. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const updateTrip = (recipe: (draft: TripData) => void) => {
    setTrip((current) => {
      if (!current) return current;
      const draft = safeClone(current);
      recipe(draft);
      return draft;
    });
  };

  const handleSave = () => {
    if (!trip) return;
    const record = saveTrip(trip, savedId);
    setSavedId(record.id);
    toast.success('Trip saved');
  };

  const handleCopy = async () => {
    if (!trip) return;
    await navigator.clipboard.writeText(tripToPlainText(trip));
    toast.success('Itinerary copied');
  };

  const handleShare = async () => {
    if (!trip) return;
    const url = createShareUrl(trip);
    await navigator.clipboard.writeText(url);
    toast.success('Share link copied');
  };

  const handleDownloadJson = () => {
    if (!trip) return;
    const blob = new Blob([JSON.stringify(trip, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${tripTitle(trip).toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'tripcraft'}-itinerary.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleRefine = async (type: string) => {
    if (!trip) return;
    setLoading(true);
    setError(null);
    try {
      const refined = normalizeTrip(await refineTrip(trip, type));
      setTrip(refined);
      toast.success('Trip refined');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to refine this trip.');
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceSearch = async () => {
    if (!trip || !placeQuery.trim()) return;
    setPlacesLoading(true);
    try {
      const response = await searchPlaces(placeQuery, trip.destination);
      setPlaceResults(response.results || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Place search failed');
    } finally {
      setPlacesLoading(false);
    }
  };

  const handleChatSend = async (message = chatInput) => {
    if (!message.trim()) return;
    const userMessage: ChatMessage = { role: 'user', text: message, timestamp: new Date().toISOString() };
    setChatMessages((messages) => [...messages, userMessage]);
    setChatInput('');
    setChatLoading(true);

    try {
      const response = await chatWithAI(message, { tripData: trip });
      setChatMessages((messages) => [...messages, { role: 'assistant', text: response.response, timestamp: response.timestamp }]);
    } catch (err) {
      setChatMessages((messages) => [
        ...messages,
        {
          role: 'assistant',
          text: err instanceof Error ? err.message : 'I could not answer that right now. Please try again.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const toggleActivity = (dayIndex: number, activityIndex: number, key: 'completed' | 'favorite') => {
    updateTrip((draft) => {
      const activity = draft.dailyItinerary[dayIndex]?.activities?.[activityIndex];
      if (activity) activity[key] = !activity[key];
    });
  };

  const editActivity = (dayIndex: number, activityIndex: number) => {
    if (!trip) return;
    const activity = trip.dailyItinerary[dayIndex]?.activities?.[activityIndex];
    if (!activity) return;

    const nextTitle = window.prompt('Activity title', activity.activity);
    if (nextTitle === null) return;
    const nextDescription = window.prompt('Description', activity.description) ?? activity.description;
    const nextCost = window.prompt('Estimated cost', String(activity.estimatedCost ?? 0));

    updateTrip((draft) => {
      const target = draft.dailyItinerary[dayIndex].activities[activityIndex];
      target.activity = nextTitle.trim() || target.activity;
      target.description = nextDescription.trim() || target.description;
      target.estimatedCost = Number(nextCost) || 0;
    });
  };

  const deleteActivity = (dayIndex: number, activityIndex: number) => {
    const removed = trip?.dailyItinerary?.[dayIndex]?.activities?.[activityIndex];
    if (!removed) return;
    setDeletedActivity({ dayIndex, activity: removed, index: activityIndex });
    updateTrip((draft) => {
      const activities = draft.dailyItinerary[dayIndex]?.activities || [];
      activities.splice(activityIndex, 1);
    });
    toast('Activity removed');
  };

  const undoDelete = () => {
    if (!deletedActivity) return;
    updateTrip((draft) => {
      draft.dailyItinerary[deletedActivity.dayIndex].activities.splice(deletedActivity.index, 0, deletedActivity.activity);
    });
    setDeletedActivity(null);
    toast.success('Activity restored');
  };

  const moveActivity = (dayIndex: number, activityIndex: number, direction: -1 | 1) => {
    updateTrip((draft) => {
      const activities = draft.dailyItinerary[dayIndex]?.activities || [];
      const nextIndex = activityIndex + direction;
      if (nextIndex < 0 || nextIndex >= activities.length) return;
      const [activity] = activities.splice(activityIndex, 1);
      activities.splice(nextIndex, 0, activity);
    });
  };

  const duplicateActivity = (dayIndex: number, activityIndex: number) => {
    updateTrip((draft) => {
      const activity = draft.dailyItinerary[dayIndex]?.activities?.[activityIndex];
      if (!activity) return;
      draft.dailyItinerary[dayIndex].activities.splice(activityIndex + 1, 0, {
        ...safeClone(activity),
        id: `copy-${Date.now()}`,
        completed: false,
      });
    });
  };

  const addActivity = () => {
    if (!trip || !activityDraft.activity.trim()) return;
    const dayIndex = Math.max(0, Number(activityDraft.day || 1) - 1);
    const nextActivity: Activity = {
      id: `custom-${Date.now()}`,
      time: activityDraft.time || 'Flexible',
      activity: activityDraft.activity,
      description: 'Custom activity added by you.',
      location: activityDraft.location || trip.destination,
      duration: activityDraft.duration || 'Flexible',
      estimatedCost: Number(activityDraft.estimatedCost) || 0,
      transport: 'Flexible',
      priority: 'medium',
      completed: false,
      favorite: false,
    };

    updateTrip((draft) => {
      if (!draft.dailyItinerary[dayIndex]) return;
      draft.dailyItinerary[dayIndex].activities.push(nextActivity);
    });
    setActivityDraft(defaultActivityDraft);
    toast.success('Activity added');
  };

  const togglePacking = (index: number) => {
    updateTrip((draft) => {
      const item = draft.packingChecklist?.[index];
      if (item) item.packed = !item.packed;
    });
  };

  const addPackingItem = () => {
    if (!packingInput.trim()) return;
    updateTrip((draft) => {
      draft.packingChecklist = draft.packingChecklist || [];
      draft.packingChecklist.push({
        item: packingInput.trim(),
        category: 'custom',
        essential: false,
        packed: false,
      });
    });
    setPackingInput('');
  };

  const deletePackingItem = (index: number) => {
    updateTrip((draft) => {
      draft.packingChecklist?.splice(index, 1);
    });
  };

  const displayedDays = useMemo(() => {
    if (!trip) return [];
    const query = activitySearch.trim().toLowerCase();
    if (!query) return trip.dailyItinerary || [];

    return (trip.dailyItinerary || []).map((day) => ({
      ...day,
      activities: (day.activities || []).filter((activity) =>
        [activity.activity, activity.description, activity.location, activity.transport].join(' ').toLowerCase().includes(query),
      ),
    }));
  }, [activitySearch, trip]);

  const budgetEntries = Object.entries(trip?.budgetBreakdown?.breakdown || {});
  const actualTotal = Object.values(actualBudget).reduce((sum, value) => sum + (Number(value) || 0), 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:items-stretch">
        <div className="relative overflow-hidden rounded-3xl p-6 text-white sm:p-8" style={{ background: 'linear-gradient(135deg, #0a223d 0%, #143a6b 50%, #1a4a8a 100%)' }}>
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=80')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              mixBlendMode: 'overlay',
            }}
            aria-hidden="true"
          />
          {/* Decorative floating elements */}
          <div className="absolute top-8 right-8 w-20 h-20 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #ff6d38, transparent)' }} />
          <div className="absolute bottom-12 left-12 w-32 h-32 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #fff, transparent)' }} />
          <div className="relative z-10 flex min-h-[460px] flex-col justify-between gap-10">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md" style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <FiZap style={{ color: '#ff6d38' }} aria-hidden="true" />
                AI-Powered Trip Planner
              </div>
              <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.5rem] leading-tight">
                Plan Your Dream Trip<br />
                <span style={{ color: '#ff6d38' }}>In Seconds.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100/80 sm:text-lg">
                Turn a simple travel idea into a detailed itinerary with budget, packing lists, weather, safety tips, local food, and more — powered by AI.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Metric icon={<FiClipboard />} label="Sections" value={trip ? '12+' : 'Ready'} />
              <Metric icon={<FiCheckCircle />} label="Progress" value={`${progress}%`} />
              <Metric icon={<FiBookmark />} label="Storage" value="Local" />
            </div>
          </div>
        </div>

        <PlannerForm
          prompt={prompt}
          preferences={preferences}
          loading={loading}
          onPromptChange={setPrompt}
          onPreferencesChange={setPreferences}
          onGenerate={() => void handleGenerate()}
          onSurprise={() => setPrompt(EXAMPLE_PROMPTS[Math.floor(Math.random() * EXAMPLE_PROMPTS.length)])}
        />
      </section>

      <section className="mt-5 flex flex-wrap gap-2">
        {SMART_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setPrompt((value) => `${value}${value ? ' ' : ''}${chip.toLowerCase()} focus.`)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition-all duration-200 hover:border-orange-300 hover:text-orange-600 hover:shadow-md hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            {chip}
          </button>
        ))}
      </section>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200" role="alert">
          <div className="flex items-start gap-3">
            <FiAlertTriangle className="mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">Something needs attention</p>
              <p className="mt-1">{error}</p>
              <button type="button" onClick={() => void handleGenerate()} className="mt-3 rounded-full bg-red-100 px-3 py-1.5 font-medium text-red-900 dark:bg-red-900/50 dark:text-red-100">
                Retry generation
              </button>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="mt-8 grid gap-4 lg:grid-cols-3" aria-live="polite">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-40 rounded-2xl bg-white shadow-md animate-shimmer" style={{ animationDelay: `${item * 0.2}s` }} />
          ))}
        </div>
      )}

      {!trip && !loading && (
        <section className="mt-8 rounded-3xl bg-white p-10 text-center shadow-lg" style={{ border: '2px dashed #cbd5e1' }}>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl" style={{ background: 'linear-gradient(135deg, #ff6d38, #e65c2b)' }}>
            <FiCompass className="text-2xl text-white" aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-2xl font-extrabold text-slate-800">Where will your adventure begin?</h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-500 leading-relaxed">
            Enter a destination and preferences above, or try one of our curated examples to see the magic of AI-powered trip planning.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {EXAMPLE_PROMPTS.slice(0, 3).map((example, index) => (
              <button
                key={example}
                type="button"
                onClick={() => setPrompt(example)}
                className="rounded-full bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-orange-50 hover:text-orange-600 hover:shadow-md hover:-translate-y-0.5"
              >
                ✨ Example {index + 1}
              </button>
            ))}
          </div>
        </section>
      )}

      {trip && (
        <section className="itinerary-content mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <TripSummary trip={trip} progress={progress} completed={summary.completed} total={summary.total} favorites={summary.favorites} />

            <ActionBar
              onSave={handleSave}
              onCopy={() => void handleCopy()}
              onShare={() => void handleShare()}
              onDownload={handleDownloadJson}
              onPrint={() => window.print()}
              onNew={() => {
                setTrip(null);
                setSavedId(undefined);
                setError(null);
                navigate('/plan');
              }}
            />

            <section className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <SectionTitle icon={<FiClock />} title="Interactive daily timeline" subtitle="Expand, complete, favorite, duplicate, delete, restore, and reorder activities." />
                <label className="relative block sm:w-72">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
                  <input
                    value={activitySearch}
                    onChange={(event) => setActivitySearch(event.target.value)}
                    placeholder="Search activities"
                    className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-teal-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950"
                  />
                </label>
              </div>

              <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
                {(trip.dailyItinerary || []).map((day) => (
                  <button
                    key={day.day}
                    type="button"
                    onClick={() => setActiveDay(day.day)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                      activeDay === day.day
                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200'
                    }`}
                  >
                    Day {day.day}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-4">
                <AnimatePresence initial={false}>
                  {displayedDays
                    .filter((day) => day.day === activeDay)
                    .map((day, dayIndexForDisplay) => {
                      const originalDayIndex = (trip.dailyItinerary || []).findIndex((entry) => entry.day === day.day);
                      return (
                        <motion.div
                          key={day.day}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950"
                        >
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <h3 className="text-lg font-bold">Day {day.day}</h3>
                              <p className="text-sm text-zinc-500">{day.date || 'Flexible date'}</p>
                            </div>
                            <span className="rounded-full bg-white px-3 py-1 text-sm text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-800">
                              {(day.activities || []).length} activities
                            </span>
                          </div>
                          {(day.activities || []).length ? (
                            <div className="space-y-3">
                              {day.activities.map((activity, activityIndex) => {
                                const originalActivityIndex = (trip.dailyItinerary[originalDayIndex]?.activities || []).findIndex((entry) => entry.id === activity.id);
                                return (
                                  <ActivityCard
                                    key={activity.id || `${dayIndexForDisplay}-${activityIndex}`}
                                    activity={activity}
                                    currency={currency}
                                    onComplete={() => toggleActivity(originalDayIndex, originalActivityIndex, 'completed')}
                                    onFavorite={() => toggleActivity(originalDayIndex, originalActivityIndex, 'favorite')}
                                    onEdit={() => editActivity(originalDayIndex, originalActivityIndex)}
                                    onDelete={() => deleteActivity(originalDayIndex, originalActivityIndex)}
                                    onDuplicate={() => duplicateActivity(originalDayIndex, originalActivityIndex)}
                                    onMoveUp={() => moveActivity(originalDayIndex, originalActivityIndex, -1)}
                                    onMoveDown={() => moveActivity(originalDayIndex, originalActivityIndex, 1)}
                                  />
                                );
                              })}
                            </div>
                          ) : (
                            <p className="rounded-2xl border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700">
                              No activities match that search.
                            </p>
                          )}
                        </motion.div>
                      );
                    })}
                </AnimatePresence>

                {deletedActivity && (
                  <button type="button" onClick={undoDelete} className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900">
                    <FiRotateCcw aria-hidden="true" />
                    Undo delete
                  </button>
                )}
              </div>
            </section>

            <AddActivityPanel draft={activityDraft} days={tripDays(trip)} onChange={setActivityDraft} onAdd={addActivity} />

            <BudgetPanel
              entries={budgetEntries}
              actualBudget={actualBudget}
              actualTotal={actualTotal}
              estimatedTotal={trip.budgetBreakdown?.totalEstimated || 0}
              currency={currency}
              onActualChange={(key, value) => setActualBudget((current) => ({ ...current, [key]: Number(value) || 0 }))}
            />

            <PackingPanel trip={trip} input={packingInput} onInput={setPackingInput} onAdd={addPackingItem} onToggle={togglePacking} onDelete={deletePackingItem} />

            <InfoGrid trip={trip} />
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start print:hidden">
            <Panel>
              <SectionTitle icon={<FiSliders />} title="AI refinement" subtitle="Update the current itinerary without starting over." />
              <div className="mt-4 grid grid-cols-2 gap-2">
                {REFINEMENTS.map(([type, label]) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => void handleRefine(type)}
                    disabled={loading}
                    className="rounded-2xl border border-zinc-200 px-3 py-2 text-left text-sm font-medium transition hover:border-teal-300 hover:bg-teal-50 disabled:opacity-60 dark:border-zinc-800 dark:hover:bg-teal-950/30"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </Panel>

            <Panel>
              <SectionTitle icon={<FiSearch />} title="Place search" subtitle="Find attractions, cafes, and nearby ideas." />
              <div className="mt-4 flex gap-2">
                <input
                  value={placeQuery}
                  onChange={(event) => setPlaceQuery(event.target.value)}
                  placeholder="cafes, museums, beaches"
                  className="min-w-0 flex-1 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-400 dark:border-zinc-800 dark:bg-zinc-950"
                />
                <button
                  type="button"
                  onClick={() => void handlePlaceSearch()}
                  disabled={placesLoading || !placeQuery.trim()}
                  className="rounded-2xl bg-zinc-950 px-3 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-zinc-950"
                  aria-label="Search places"
                >
                  <FiSearch aria-hidden="true" />
                </button>
              </div>
              <div className="mt-4 space-y-3">
                {placeResults.map((place) => (
                  <div key={place.id} className="rounded-2xl bg-zinc-50 p-3 text-sm dark:bg-zinc-950">
                    <p className="font-semibold">{place.name}</p>
                    <p className="mt-1 text-zinc-600 dark:text-zinc-400">{place.description}</p>
                    <p className="mt-2 text-xs text-zinc-500">{place.rating?.toFixed?.(1) || place.rating}/5 - {place.address}</p>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel>
              <SectionTitle icon={<FiEdit3 />} title="Notes" subtitle="Private planning notes for this browser." />
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={6}
                placeholder="Reservations, reminders, booking references..."
                className="mt-4 w-full resize-none rounded-2xl border border-zinc-200 bg-white p-3 text-sm outline-none focus:border-teal-400 dark:border-zinc-800 dark:bg-zinc-950"
              />
            </Panel>

            <Panel>
              <SectionTitle icon={<FiMessageCircle />} title="Travel assistant" subtitle="Ask context-aware questions about this trip." />
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                <FiMessageCircle aria-hidden="true" />
                Open assistant
              </button>
            </Panel>
          </aside>
        </section>
      )}

      <ChatModal
        open={chatOpen}
        messages={chatMessages}
        input={chatInput}
        loading={chatLoading}
        onClose={() => setChatOpen(false)}
        onInput={setChatInput}
        onSend={() => void handleChatSend()}
        onSuggestion={(message) => void handleChatSend(message)}
      />
    </div>
  );
};

const Metric = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:scale-[1.02]" style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
    <div className="flex items-center gap-2 text-sm font-medium text-blue-200/80">
      {icon}
      {label}
    </div>
    <p className="mt-2 text-2xl font-extrabold">{value}</p>
  </div>
);

const PlannerForm = ({
  prompt,
  preferences,
  loading,
  onPromptChange,
  onPreferencesChange,
  onGenerate,
  onSurprise,
}: {
  prompt: string;
  preferences: Preferences;
  loading: boolean;
  onPromptChange: (value: string) => void;
  onPreferencesChange: (value: Preferences) => void;
  onGenerate: () => void;
  onSurprise: () => void;
}) => {
  const updatePreference = (key: keyof Preferences, value: string) => onPreferencesChange({ ...preferences, [key]: value });

  return (
    <div className="rounded-3xl bg-white p-5 shadow-lg sm:p-6 dark:bg-slate-800" style={{ border: '1px solid rgba(226,232,240,0.8)' }}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 dark:text-white">Plan your trip</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Describe your dream trip or fill in the preferences below.</p>
        </div>
        <button type="button" onClick={onSurprise} className="rounded-full px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg" style={{ background: 'linear-gradient(135deg, #ff6d38, #e65c2b)' }}>
          ✨ Surprise me
        </button>
      </div>

      <label className="mt-5 block">
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Travel description</span>
        <textarea
          value={prompt}
          onChange={(event) => onPromptChange(event.target.value)}
          rows={5}
          placeholder="Example: 5-day Tokyo trip with local food, anime, photography, moderate budget, and fewer crowds."
          className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 leading-6 outline-none transition-all duration-200 focus:border-orange-400 focus:bg-white focus:shadow-md placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-800"
        />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Input label="Destination" value={preferences.destination} onChange={(value) => updatePreference('destination', value)} placeholder="Japan" />
        <Input label="Days" value={preferences.days} onChange={(value) => updatePreference('days', value)} placeholder="6" type="number" />
        <Input label="Budget" value={preferences.budget} onChange={(value) => updatePreference('budget', value)} placeholder="$1500" />
        <Select label="Group" value={preferences.group} onChange={(value) => updatePreference('group', value)} options={['', 'Solo', 'Couple', 'Family', 'Friends']} />
        <Select label="Style" value={preferences.style} onChange={(value) => updatePreference('style', value)} options={['', 'Budget', 'Balanced', 'Luxury', 'Adventure', 'Culture', 'Relaxed']} />
        <Select label="Pace" value={preferences.pace} onChange={(value) => updatePreference('pace', value)} options={['', 'Relaxed', 'Moderate', 'Fast-paced']} />
        <Input label="Transport" value={preferences.transportation} onChange={(value) => updatePreference('transportation', value)} placeholder="Metro, taxi" />
        <Input label="Food" value={preferences.food} onChange={(value) => updatePreference('food', value)} placeholder="Vegetarian, street food" />
        <Input label="Stay type" value={preferences.accommodation} onChange={(value) => updatePreference('accommodation', value)} placeholder="Hotel, hostel" />
        <Input label="Accessibility" value={preferences.accessibility} onChange={(value) => updatePreference('accessibility', value)} placeholder="Low walking" />
      </div>

      <button
        type="button"
        onClick={onGenerate}
        disabled={loading}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:shadow-xl hover:scale-[1.01] disabled:opacity-60"
        style={{ background: 'linear-gradient(135deg, #ff6d38, #e65c2b)' }}
      >
        {loading ? <FiRefreshCw className="animate-spin" aria-hidden="true" /> : <FiZap aria-hidden="true" />}
        {loading ? 'Crafting your itinerary...' : '🚀 Generate Itinerary'}
      </button>
    </div>
  );
};

const Input = ({ label, value, onChange, placeholder, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: string }) => (
  <label className="block">
    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</span>
    <input
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 focus:border-orange-400 focus:bg-white focus:shadow-sm placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-800"
    />
  </label>
);

const Select = ({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) => (
  <label className="block">
    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</span>
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 focus:border-orange-400 focus:bg-white focus:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-800"
    >
      {options.map((option) => (
        <option key={option || 'blank'} value={option}>
          {option || 'Any'}
        </option>
      ))}
    </select>
  </label>
);

const Panel = ({ children }: { children: React.ReactNode }) => (
  <section className="rounded-2xl bg-white p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:bg-slate-800" style={{ border: '1px solid rgba(226,232,240,0.6)' }}>{children}</section>
);

const SectionTitle = ({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle?: string }) => (
  <div className="flex items-start gap-3">
    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: 'linear-gradient(135deg, #0a223d, #143a6b)' }}>{icon}</span>
    <div>
      <h2 className="font-bold text-slate-800 dark:text-white">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
    </div>
  </div>
);

const TripSummary = ({ trip, progress, completed, total, favorites }: { trip: TripData; progress: number; completed: number; total: number; favorites: number }) => (
  <section className="rounded-2xl bg-white p-6 shadow-lg dark:bg-slate-800" style={{ border: '1px solid rgba(226,232,240,0.6)' }}>
    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <p className="text-sm font-bold uppercase tracking-wider" style={{ color: '#ff6d38' }}>Current itinerary</p>
        <h2 className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-white">{tripTitle(trip)}</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-500 dark:text-slate-400">{trip.summary}</p>
      </div>
      <div className="grid min-w-72 grid-cols-2 gap-3">
        <Stat icon={<FiCalendar />} label="Days" value={String(tripDays(trip))} />
        <Stat icon={<FiDollarSign />} label="Budget" value={money(trip.budgetBreakdown?.totalEstimated || 0, trip.budgetBreakdown?.currency || 'USD')} />
        <Stat icon={<FiCheckCircle />} label="Done" value={`${completed}/${total}`} />
        <Stat icon={<FiHeart />} label="Favorites" value={String(favorites)} />
      </div>
    </div>
    <div className="mt-5">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-700 dark:text-slate-300">Trip completion</span>
        <span className="font-bold" style={{ color: '#ff6d38' }}>{progress}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #ff6d38, #e65c2b, #ff8f5c)' }} />
      </div>
    </div>
  </section>
);

const Stat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="rounded-xl bg-slate-50 p-4 transition-all duration-200 hover:shadow-md dark:bg-slate-900" style={{ border: '1px solid rgba(226,232,240,0.5)' }}>
    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
      {icon}
      {label}
    </div>
    <p className="mt-2 text-lg font-extrabold text-slate-800 dark:text-white">{value}</p>
  </div>
);

const ActionBar = ({
  onSave,
  onCopy,
  onShare,
  onDownload,
  onPrint,
  onNew,
}: {
  onSave: () => void;
  onCopy: () => void;
  onShare: () => void;
  onDownload: () => void;
  onPrint: () => void;
  onNew: () => void;
}) => (
  <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-3 shadow-md dark:bg-slate-800 print:hidden" style={{ border: '1px solid rgba(226,232,240,0.6)' }}>
    <IconButton icon={<FiSave />} label="Save" onClick={onSave} />
    <IconButton icon={<FiCopy />} label="Copy" onClick={onCopy} />
    <IconButton icon={<FiShare2 />} label="Share" onClick={onShare} />
    <IconButton icon={<FiDownload />} label="JSON" onClick={onDownload} />
    <IconButton icon={<FiPrinter />} label="Print" onClick={onPrint} />
    <IconButton icon={<FiPlus />} label="New trip" onClick={onNew} />
  </div>
);

const IconButton = ({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
  >
    {icon}
    {label}
  </button>
);

const ActivityCard = ({
  activity,
  currency,
  onComplete,
  onFavorite,
  onEdit,
  onDelete,
  onDuplicate,
  onMoveUp,
  onMoveDown,
}: {
  activity: Activity;
  currency: string;
  onComplete: () => void;
  onFavorite: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}) => (
  <article className={`rounded-xl border p-4 transition-all duration-300 hover:shadow-md ${activity.completed ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/20' : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800'}`}>
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold text-white" style={{ background: '#0a223d' }}>
            <FiClock aria-hidden="true" />
            {activity.time || 'Flexible'}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 font-medium text-blue-700">
            <FiMapPin aria-hidden="true" />
            {activity.location || 'TBD'}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 font-semibold" style={{ color: '#e65c2b' }}>
            <FiDollarSign aria-hidden="true" />
            {money(activity.estimatedCost || 0, currency)}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-bold text-slate-800 dark:text-white">{activity.activity}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{activity.description}</p>
        <p className="mt-2 text-xs text-slate-400">
          {activity.duration || 'Duration TBD'} · {activity.transport || 'Transport TBD'} · <span className="capitalize">{activity.priority || 'medium'} priority</span>
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-1.5">
        <TinyButton label={activity.completed ? 'Complete' : 'Mark complete'} icon={activity.completed ? <FiCheckCircle /> : <FiCircle />} onClick={onComplete} active={activity.completed} />
        <TinyButton label="Favorite" icon={<FiHeart />} onClick={onFavorite} active={activity.favorite} />
        <TinyButton label="Edit" icon={<FiEdit3 />} onClick={onEdit} />
        <TinyButton label="Duplicate" icon={<FiCopy />} onClick={onDuplicate} />
        <TinyButton label="Move up" icon={<FiArrowUp />} onClick={onMoveUp} />
        <TinyButton label="Move down" icon={<FiArrowDown />} onClick={onMoveDown} />
        <TinyButton label="Delete" icon={<FiTrash2 />} onClick={onDelete} danger />
      </div>
    </div>
  </article>
);

const TinyButton = ({ icon, label, onClick, active, danger }: { icon: React.ReactNode; label: string; onClick: () => void; active?: boolean; danger?: boolean }) => (
  <button
    type="button"
    onClick={onClick}
    title={label}
    aria-label={label}
    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition-all duration-200 hover:scale-110 ${
      active
        ? 'border-emerald-300 bg-emerald-100 text-emerald-700'
        : danger
          ? 'border-red-200 bg-red-50 text-red-600 hover:bg-red-100'
          : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-orange-300 hover:text-orange-600'
    }`}
  >
    {icon}
  </button>
);

const AddActivityPanel = ({ draft, days, onChange, onAdd }: { draft: ActivityDraft; days: number; onChange: (draft: ActivityDraft) => void; onAdd: () => void }) => (
  <Panel>
    <SectionTitle icon={<FiPlus />} title="Add custom activity" subtitle="Drop your own plan into any itinerary day." />
    <div className="mt-4 grid gap-3 sm:grid-cols-3">
      <Input label="Day" value={draft.day} onChange={(value) => onChange({ ...draft, day: value })} type="number" placeholder={`1-${days}`} />
      <Input label="Time" value={draft.time} onChange={(value) => onChange({ ...draft, time: value })} placeholder="7:00 PM" />
      <Input label="Cost" value={draft.estimatedCost} onChange={(value) => onChange({ ...draft, estimatedCost: value })} type="number" placeholder="25" />
      <Input label="Activity" value={draft.activity} onChange={(value) => onChange({ ...draft, activity: value })} placeholder="Sunset walk" />
      <Input label="Location" value={draft.location} onChange={(value) => onChange({ ...draft, location: value })} placeholder="Old town" />
      <Input label="Duration" value={draft.duration} onChange={(value) => onChange({ ...draft, duration: value })} placeholder="90 minutes" />
    </div>
    <button type="button" onClick={onAdd} className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">
      <FiPlus aria-hidden="true" />
      Add activity
    </button>
  </Panel>
);

const BudgetPanel = ({
  entries,
  actualBudget,
  actualTotal,
  estimatedTotal,
  currency,
  onActualChange,
}: {
  entries: [string, number][];
  actualBudget: Record<string, number>;
  actualTotal: number;
  estimatedTotal: number;
  currency: string;
  onActualChange: (key: string, value: string) => void;
}) => (
  <Panel>
    <SectionTitle icon={<FiDollarSign />} title="Budget tracker" subtitle="Compare AI estimates with your expected actual spend." />
    <div className="mt-5 grid gap-5 lg:grid-cols-[220px_1fr]">
      <div
        className="flex aspect-square items-center justify-center rounded-full p-5"
        style={{ background: `conic-gradient(#0d9488 ${Math.min(100, (actualTotal / Math.max(estimatedTotal, 1)) * 100)}%, #e4e4e7 0)` }}
      >
        <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center dark:bg-zinc-900">
          <span className="text-xs uppercase tracking-wide text-zinc-500">Actual</span>
          <strong className="text-2xl">{money(actualTotal, currency)}</strong>
          <span className="text-xs text-zinc-500">of {money(estimatedTotal, currency)}</span>
        </div>
      </div>
      <div className="space-y-3">
        {entries.map(([key, value]) => {
          const pct = Math.round((Number(value) / Math.max(estimatedTotal, 1)) * 100);
          return (
            <div key={key} className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-950">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-medium capitalize">{key}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-zinc-500">{money(value, currency)}</span>
                  <input
                    value={actualBudget[key] ?? 0}
                    onChange={(event) => onActualChange(key, event.target.value)}
                    type="number"
                    className="w-24 rounded-xl border border-zinc-200 bg-white px-2 py-1 text-sm dark:border-zinc-800 dark:bg-zinc-900"
                    aria-label={`Actual ${key} budget`}
                  />
                </div>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div className="h-full rounded-full bg-amber-400" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </Panel>
);

const PackingPanel = ({
  trip,
  input,
  onInput,
  onAdd,
  onToggle,
  onDelete,
}: {
  trip: TripData;
  input: string;
  onInput: (value: string) => void;
  onAdd: () => void;
  onToggle: (index: number) => void;
  onDelete: (index: number) => void;
}) => {
  const packed = trip.packingChecklist?.filter((item) => item.packed).length || 0;
  const total = trip.packingChecklist?.length || 0;

  return (
    <Panel>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <SectionTitle icon={<FiPackage />} title="Packing checklist" subtitle="Check, add, and remove packing items." />
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          {packed}/{total} packed
        </span>
      </div>
      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(event) => onInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onAdd();
          }}
          placeholder="Add item"
          className="min-w-0 flex-1 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-400 dark:border-zinc-800 dark:bg-zinc-950"
        />
        <button type="button" onClick={onAdd} className="rounded-2xl bg-zinc-950 px-3 py-2 text-white dark:bg-white dark:text-zinc-950" aria-label="Add packing item">
          <FiPlus aria-hidden="true" />
        </button>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {(trip.packingChecklist || []).map((item, index) => (
          <div key={`${item.item}-${index}`} className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <button type="button" onClick={() => onToggle(index)} className="text-teal-700" aria-label={item.packed ? 'Mark unpacked' : 'Mark packed'}>
              {item.packed ? <FiCheckCircle /> : <FiCircle />}
            </button>
            <div className="min-w-0 flex-1">
              <p className={`truncate text-sm font-medium ${item.packed ? 'text-zinc-400 line-through' : ''}`}>{item.item}</p>
              <p className="text-xs capitalize text-zinc-500">{item.category}{item.essential ? ' - essential' : ''}</p>
            </div>
            <button type="button" onClick={() => onDelete(index)} className="text-red-600" aria-label="Delete packing item">
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>
    </Panel>
  );
};

const InfoGrid = ({ trip }: { trip: TripData }) => {
  const ratings = Object.entries(trip.aiRatings || {}).filter(([, value]) => value !== undefined);

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <InfoCard icon={<FiCoffee />} title="Food recommendations" groups={trip.foodRecommendations || {}} />
      <InfoCard icon={<FiCompass />} title="Hidden gems" items={(trip.hiddenGems || []).map((gem) => `${gem.name}: ${gem.description} (${gem.location})`)} />
      <InfoCard icon={<FiShield />} title="Safety tips" items={(trip.safetyTips || []).map((tip) => `${tip.category}: ${tip.tip}`)} />
      <InfoCard icon={<FiActivity />} title="Weather" groups={{ temperature: [trip.weatherInfo?.expectedTemperature], rain: [trip.weatherInfo?.rainProbability], humidity: [trip.weatherInfo?.humidity], advice: trip.weatherInfo?.packingAdvice || [], alerts: trip.weatherInfo?.weatherAlerts || [] }} />
      <InfoCard icon={<FiTruck />} title="Transportation" items={[trip.transportationGuide?.primaryMode, trip.transportationGuide?.estimatedTravelTime, ...(trip.transportationGuide?.options || []).map((option) => `${option.type}: ${option.description} (${option.cost})`)].filter(Boolean) as string[]} />
      <InfoCard icon={<FiGlobe />} title="Local etiquette" groups={trip.travelEtiquette || {}} />
      <InfoCard icon={<FiPhone />} title="Emergency contacts" groups={trip.emergencyContacts || {}} />
      <InfoCard icon={<FiInfo />} title="Travel tips" items={trip.travelTips || []} />
      <Panel>
        <SectionTitle icon={<FiStar />} title="AI travel intelligence" subtitle="Quick qualitative scores from the generated itinerary." />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {ratings.map(([key, value]) => (
            <div key={key} className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-950">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{ratingLabel(key)}</p>
              <p className="mt-1 font-bold">{String(value)}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
};

const InfoCard = ({ icon, title, items, groups }: { icon: React.ReactNode; title: string; items?: string[]; groups?: Record<string, any> }) => (
  <Panel>
    <SectionTitle icon={icon} title={title} />
    <div className="mt-4 space-y-3 text-sm">
      {items?.filter(Boolean).map((item, index) => (
        <p key={`${item}-${index}`} className="rounded-2xl bg-zinc-50 p-3 leading-6 text-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
          {item}
        </p>
      ))}
      {groups &&
        Object.entries(groups).map(([key, value]) => {
          const list = Array.isArray(value) ? value.filter(Boolean) : [value].filter(Boolean);
          if (!list.length) return null;
          return (
            <div key={key} className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-950">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{ratingLabel(key)}</p>
              <div className="mt-2 space-y-1 text-zinc-700 dark:text-zinc-300">
                {list.map((entry, index) => (
                  <p key={`${key}-${index}`}>{String(entry)}</p>
                ))}
              </div>
            </div>
          );
        })}
    </div>
  </Panel>
);

const ChatModal = ({
  open,
  messages,
  input,
  loading,
  onClose,
  onInput,
  onSend,
  onSuggestion,
}: {
  open: boolean;
  messages: ChatMessage[];
  input: string;
  loading: boolean;
  onClose: () => void;
  onInput: (value: string) => void;
  onSend: () => void;
  onSuggestion: (message: string) => void;
}) => {
  if (!open) return null;

  const suggestions = ['How can I reduce walking?', 'What should I pack?', 'Where should I eat?', 'What scams should I know?'];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-4 backdrop-blur-sm sm:items-center print:hidden" role="dialog" aria-modal="true">
      <div className="flex h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-200 p-4 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-400/15 dark:text-teal-200">
              <FiMessageCircle aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-bold">Travel assistant</h2>
              <p className="text-sm text-zinc-500">Context-aware planning help</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" aria-label="Close chat">
            <FiX aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {!messages.length && (
            <div className="rounded-3xl bg-zinc-50 p-5 text-sm text-zinc-600 dark:bg-zinc-950 dark:text-zinc-400">
              Ask anything about the itinerary, budget, packing, safety, food, or transport.
            </div>
          )}
          {messages.map((message, index) => (
            <div key={`${message.timestamp}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[82%] rounded-3xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'bg-teal-600 text-white' : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200'}`}>
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => onSuggestion(suggestion)} className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300">
                {suggestion}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(event) => onInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') onSend();
              }}
              placeholder="Ask about this trip..."
              className="min-w-0 flex-1 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-400 dark:border-zinc-800 dark:bg-zinc-950"
            />
            <button type="button" onClick={onSend} disabled={loading || !input.trim()} className="rounded-2xl bg-zinc-950 px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-zinc-950" aria-label="Send message">
              {loading ? <FiRefreshCw className="animate-spin" /> : <FiSend />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
