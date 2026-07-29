import type { TripData } from '../types';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const endpoint = (path: string) => `${API_BASE}${path}`;

type RequestOptions = {
  signal?: AbortSignal;
  timeoutMs?: number;
};

const requestJson = async <T>(path: string, init: RequestInit = {}, options: RequestOptions = {}): Promise<T> => {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), options.timeoutMs || 18000);

  const abortFromCaller = () => controller.abort();
  options.signal?.addEventListener('abort', abortFromCaller);

  try {
    const response = await fetch(endpoint(path), {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers || {}),
      },
      signal: controller.signal,
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok || payload?.error) {
      const fallback =
        response.status === 429
          ? 'Too many requests. Please wait a moment before trying again.'
          : response.status >= 500
            ? 'The travel service is having a moment. Please try again shortly.'
            : 'Unable to complete the request.';

      throw new Error(payload?.message || payload?.error || fallback);
    }

    return payload as T;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timed out or was cancelled. Please try again.');
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
    options.signal?.removeEventListener('abort', abortFromCaller);
  }
};

export const generateTrip = async (prompt: string, options: RequestOptions = {}): Promise<TripData> => {
  if (!prompt.trim()) {
    throw new Error('Describe the trip you want to plan first.');
  }

  const data = await requestJson<TripData>(
    '/api/generate-trip',
    {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    },
    { ...options, timeoutMs: options.timeoutMs || 22000 },
  );

  if (!data.destination || !Array.isArray(data.dailyItinerary) || !data.budgetBreakdown) {
    throw new Error('The travel service returned an incomplete itinerary. Please retry.');
  }

  return data;
};

export const refineTrip = async (tripData: TripData, refinement: string): Promise<TripData> => {
  return requestJson<TripData>(
    '/api/refine-trip',
    {
      method: 'POST',
      body: JSON.stringify({ tripData, refinement }),
    },
    { timeoutMs: 16000 },
  );
};

export const searchPlaces = async (query: string, destination: string): Promise<{ results: any[]; totalResults: number }> => {
  return requestJson<{ results: any[]; totalResults: number }>(
    '/api/search-places',
    {
      method: 'POST',
      body: JSON.stringify({ query, destination }),
    },
    { timeoutMs: 12000 },
  );
};

export const chatWithAI = async (
  message: string,
  context?: any,
): Promise<{ response: string; timestamp: string; conversationId: string; suggestions: string[] }> => {
  return requestJson(
    '/api/chat',
    {
      method: 'POST',
      body: JSON.stringify({ message, context }),
    },
    { timeoutMs: 12000 },
  );
};

export const checkHealth = async (): Promise<{ status: string; message: string }> => {
  return requestJson('/api/health', { method: 'GET' }, { timeoutMs: 6000 });
};
