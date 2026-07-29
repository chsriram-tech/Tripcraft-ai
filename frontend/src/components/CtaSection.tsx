// src/components/CtaSection");
      { CtaSection from 'react';
import { useState } from 'react';
import { api } from '../services/api';

export const CtaSection: React.FC = () => {
  const [isPlanning, setIsPlanning] = useState(false);
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState('');
  const [interests, setInterests] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsPlanning(true);

    if (!destination.trim()) {
      setError('Please enter a destination');
      setIsPlanning(false);
      return;
    }

    try {
      const prompt = `I want to plan a ${days || 'few-day'} trip to ${destination}. My interests include: ${interests || 'exploring local culture, food, and sights'}.`;
      const tripData = await api.generateTrip(prompt);
      // In a real app, we would navigate to the trip planner or show results
      setSuccess(`Great! We've created a personalized itinerary for your trip to ${destination}. Let's refine it together!`);
      setDestination('');
      setDays('');
      setInterests('');
    } catch (err: any) {
      setError(err.message || 'Failed to create trip plan. Please try again.');
    } finally {
      setIsPlanning(false);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Ready to Plan Your Dream Trip?
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Start by telling us where you want to go and what interests you.
          We'll create a personalized itinerary just for you.
        </p>
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-600">
            {success}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
          <div className="space-y-2 text-left">
            <label htmlFor="destination" className="block font-medium text-gray-700">
              Destination
            </label>
            <input
              type="text"
              id="destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where would you like to go? (e.g., Paris, Japan, Hawaii)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-primary-500 focus:ring-primary-200"
              disabled={isPlanning}
            />
          </div>

          <div className="space-y-2 text-left">
            <label htmlFor="days" className="block font-medium text-gray-700">
              Trip Duration (optional)
            </label>
            <input
              type="number"
              id="days"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              placeholder="Number of days (e.g., 5)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-primary-500 focus:ring-primary-200"
              disabled={isPlanning}
              min="1"
              max="30"
            />
          </div>

          <div className="space-y-2 text-left">
            <label htmlFor="interests" className="block font-medium text-gray-700">
              Your Interests (optional)
            </label>
            <textarea
              id="interests"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="What do you love to do? (e.g., food, hiking, museums, beaches, nightlife)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-primary-500 focus:ring-primary-200"
              disabled={isPlanning}
              rows="3"
            />
          </div>

          <button
            type="submit"
            disabled={isPlanning}
            className="w-full px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPlanning ? 'Creating your trip...' : 'Start Planning'}
          </button>
        </form>
      </div>
    </section>
  );
};