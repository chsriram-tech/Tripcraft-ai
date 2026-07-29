// src/components/FeaturesSection.tsx
import React from 'react';
import { MapPin, Zap, Heart, ShieldCheck } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Travelers Choose TripCraft AI
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We combine cutting-edge AI with genuine travel expertise to create itineraries
            that feel personally crafted just for you.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Personalized Itineraries */}
          <div className="flex flex-col items-center gap-6 text-center p-8 bg-gray-50 rounded-xl">
            <MapPin className="w-12 h-12 text-primary-600"/>
            <h3 className="text-xl font-semibold text-gray-900">Truly Personalized</h3>
            <p className="text-gray-600">
              Every recommendation considers your interests, travel style, and preferences
              to create an itinerary that feels uniquely yours.
            </p>
          </div>

          {/* AI Powered */}
          <div className="flex flex-col items-center gap-6 text-center p-8 bg-gray-50 rounded-xl">
            <Zap className="w-12 h-12 text-primary-600"/>
            <h3 className="text-xl font-semibold text-gray-900">AI-Powered Planning</h3>
            <p className="text-gray-600">
              Advanced AI analyzes thousands of data points to suggest hidden gems,
              optimal timing, and local experiences you won't find in guidebooks.
            </p>
          </div>

          {/* Human Touch */}
          <div className="flex flex-col items-center gap-6 text-center p-8 bg-gray-50 rounded-xl">
            <Heart className="w-12 h-12 text-primary-600"/>
            <h3 className="text-xl font-semibold text-gray-900">Human Touch</h3>
            <p className="text-gray-600">
              Our travel experts curate and refine every suggestion, ensuring each
              recommendation meets real-world quality standards.
            </p>
          </div>

          {/* Stress Free */}
          <div className="flex flex-col items-center gap-6 text-center p-8 bg-gray-50 rounded-xl">
            <ShieldCheck className="w-12 h-12 text-primary-600"/>
            <h3 className="text-xl font-semibold text-gray-900">Stress-Free Planning</h3>
            <p className="text-gray-600">
              Say goodbye to endless research and conflicting reviews. We handle the
              complexity so you can focus on enjoying your trip.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};