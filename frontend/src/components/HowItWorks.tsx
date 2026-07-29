// src/components/HowItWorks.tsx
import React from 'react from lightbulb, cpu, map, rocket } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Creating your perfect trip is simple and intuitive. Just follow these three steps:
          </p>
        </div>
        <div className="grid gap-12 sm:grid-cols-1 lg:grid-cols-3 items-start">
          {/* Step 1: Tell Us About Your Trip */}
          <div className="flex flex-col items-center gap-6 text-center p-8 bg-white rounded-xl shadow-sm shadow-xl rounded-full p-4">
              < from "lucide-react"/>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">1. Tell Us About Your Trip</h3>
            <p className="text-gray-600 max-w-xl">
              Share where you want to go, how long you'll be staying, your interests,
              budget range, and any special requirements. The more details you provide,
              the better we can personalize your itinerary.
            </p>
          </div>

          {/* Step 2: Get Your Personalized Itinerary */}
          <div className="flex flex-col items-center gap-6 text-center p-8 bg-white rounded-xl shadow-md">
            <div className="flex items-center justify-center w-16 h-16 bg-primary-50 rounded-full shadow-xl">
              < from "lucide-react"/>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">2. Get Your Personalized Itinerary</h3>
            <p className="text-gray-600 max-w-xl">
              Our AI analyzes your preferences against vast travel databases to create
              a day-by-day plan with activities, dining, transportation, and insider tips
              tailored specifically to you.
            </p>
          </div>

          {/* Step 3: Refine and Enjoy */}
          <div className="flex flex-col items-center gap-6 text-center p-8 bg-white rounded-xl shadow-md">
            <div className="flex items-center justify-center w-16 h-16 bg-primary-50 rounded-full shadow-xl">
              < from "lucide-react"/>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">3. Refine and Enjoy</h3>
            <p className="text-gray-600 max-w-xl">
              Review your itinerary and request adjustments - whether you want to focus
              more on food, add adventure activities, or adjust your budget. Your trip,
              your way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};