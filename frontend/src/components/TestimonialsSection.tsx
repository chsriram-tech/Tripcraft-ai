// src/components/TestimonialsSection.tsx
import React from 'react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      location: "San Francisco, CA",
      rating: 5,
      text: "TripCraft completely transformed how I plan vacations. The AI understood exactly what I wanted - a mix of cultural experiences and relaxation in Kyoto. Every recommendation felt like it was hand-picked by a local friend who knows the city intimately.",
      tripType: "Cultural Immersion",
      destination: "Kyoto, Japan"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      location: "Austin, TX",
      rating: 5,
      text: "As a food lover, I was blown away by how well the AI captured the culinary scene in Barcelona. From hidden tapas bars to Michelin-starred restaurants, every meal was a discovery. The itinerary even accounted for siesta time - something I wouldn't have thought to plan for!",
      tripType: "Food & Wine",
      destination: "Barcelona, Spain"
    },
    {
      id: 3,
      name: "Jennifer Lopez",
      location: "New York, NY",
      rating: 5,
      text: "Planning our honeymoon to Paris was stressful until we used TripCraft. It suggested the perfect balance of romantic experiences, iconic sights, and local neighborhoods. The hotel recommendations were spot-on, and we discovered charming cafes we would have never found on our own.",
      tripType: "Romantic Getaway",
      destination: "Paris, France"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          What Travelers Are Saying
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 bg-primary-50 rounded-full flex items-center justify-center">
                  < from "lucide-react"/>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                  <div className="flex items-center mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={star <= testimonial.rating ? "text-yellow-400" : "text-gray-300"}>
                        <polygon points="12 2 15.09 8.26 22 9.27 13.53 14.02 15.06 21.06 12 17.77 8.94 21.06 10.47 14.02 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-gray-600 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  < from "lucide-react"/> {testimonial.destination}
                </p>
                <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                  < from "lucide-react"/> {testimonial.tripType}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button
            className="px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Read All Reviews
          </button>
        </div>
      </div>
    </section>
  );
};