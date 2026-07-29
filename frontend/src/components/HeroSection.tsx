// src/components/HeroSection.tsx
import React from 'react';
import { TravelPlane } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl mb-6">
            Plan Your Perfect Trip<br />
            <span className="text-primary-600">With AI-Powered Personalization</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto">
            Tell us where you want to go and what you love, and we'll create a personalized itinerary
            that matches your travel style, budget, and interests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="flex-1 px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg
                         hover:bg-primary-700 transition-colors transform hover:-scale-[102%]"
            >
              Start Planning Your Trip
            </button>
            <button
              className="flex-1 px-8 py-4 border border-primary-600 text-primary-600 font-semibold
                         rounded-lg hover:bg-primary-50 transition-colors"
            >
              See How It Works
            </button>
          </div>
        </div>
        <div className="mt-16 flex justify-center">
          <div className="relative w-48 h-48">
            <svg className="absolute -top-12 left-1/2 -translate-x-1/2 w-20 h-20 text-primary-500/20"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v4l3 3"/>
            </svg>
            <TravelPlane className="absolute top-0 right-0 w-24 h-24 text-primary-600/80"
                         rotate={15}
                         animation="float 6s ease-in-out infinite"
                         style={{ animationDelay: '0s' }} />
            <TravelPlane className="absolute bottom-0 left-0 w-20 h-20 text-primary-500/70"
                         rotate={-10}
                         animation="float 4s ease-in-out infinite"
                         style={{ animationDelay: '2s' }} />
          </div>
        </div>
      </div>
    </section>
  );
};