// Quick test to verify API service works
import { describe, it, expect, vi } from 'vitest';
import { generateTrip, refineTrip, searchPlaces, chatWithAI, checkHealth } from './services/api';

// Mock the global fetch function
global.fetch = vi.fn();

describe('API Service Tests', () => {
  beforeEach(() => {
    fetch.mockReset();
  });

  it('should call generateTrip with correct parameters', async () => {
    const mockResponse = {
      destination: 'Paris',
      days: 3,
      budgetBreakdown: { totalEstimated: 1000 },
      dailyItinerary: []
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    });

    const result = await generateTrip('3-day trip to Paris');

    expect(fetch).toHaveBeenCalledWith('/api/generate-trip', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: '3-day trip to Paris' })
    });

    expect(result).toEqual(mockResponse);
  });

  it('should handle API errors', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500
    });

    await expect(generateTrip('test prompt')).rejects.toThrow('Failed to generate trip: 500');
  });
});