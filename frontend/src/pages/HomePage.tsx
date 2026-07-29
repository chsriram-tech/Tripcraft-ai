import { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

export const HomePage = () => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    // Navigate to trip planner with the prompt
    window.location.href = `/plan?prompt=${encodeURIComponent(prompt)}`;
  };

  const examplePrompts = [
    "I am planning a 6-day trip to Japan with my friends. My budget is $1500. I enjoy photography, anime, local food, temples, and nature. Avoid crowded places and expensive restaurants.",
    "Planning a relaxing 4-day solo trip to Bali, focused on beaches and yoga.",
    "Family trip to Rome for 5 days with two kids, budget-friendly, avoid too much walking.",
    "Adventure trip to Patagonia for 8 days with hiking, glacier trekking, and wildlife spotting.",
    "Romantic getaway to Paris for 3 days with fine dining, art museums, and scenic walks."
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
        <div className="max-w-2xl text-center space-y-6">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            TripCraft AI
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            Transform your travel dreams into personalized itineraries with AI-powered planning.
            Describe your ideal trip and let our intelligent travel planner create a detailed day-by-day plan.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 w-full max-w-xl">
            <Input
              type="text"
              placeholder="Describe your dream trip..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" variant="primary" className="px-8">
              Plan My Trip
            </Button>
          </form>
          <div className="flex flex-wrap gap-2 justify-center mt-6">
            {examplePrompts.slice(0, 3).map((prompt, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => setPrompt(prompt)}
              >
                Example {index + 1}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Describe Your Trip</h3>
              <p className="text-gray-600">
                Tell us about your dream destination, budget, interests, and travel preferences in plain language.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 014.438 0V5a1 1 0 00-1-1H2a1 1 0 00-1 1v12c0 .734.413 1.312.945 1.487A10.074 10.074 0 015 13c-.578.093-1.15.18-1.701.256-.65.09-1.104.289-1.465.578-.36.289-.574.738-.574 1.243v.07c0 .414.336.756.75.756h4.164c2.987 0 5.404-2.425 5.404-5.413V9a1 1 0 00-1-1h-3.17a1 1 0 01-.707-.293l-1.414-1.414A1 1 0 008 5.414V4a1 1 0 00-1-1H5a1 1 0 00-1 0c0 .999.897l-.354.893a2 2 0 00-.293.707l-.707.707A2 2 0 003 9.414v3.586a2 2 0 00.586 1.414l1.414-1.414a1 1 0 01.707-.293H7a1 1 0 00-1 1v2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Planning</h3>
              <p className="text-gray-600">
                Our advanced AI analyzes your preferences and creates a personalized day-by-day itinerary with activities, dining, and accommodations.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Explore & Customize</h3>
              <p className="text-gray-600">
                View your interactive itinerary, make adjustments, drag & drop activities, and track your budget in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to plan your next adventure?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Start planning your perfect trip in minutes with our AI travel assistant.
          </p>
          <Button
            variant="primary"
            className="px-8 py-3 text-lg"
            onClick={() => window.location.href = '/plan'}
          >
            Start Planning
          </Button>
        </div>
      </section>
    </div>
  );
};