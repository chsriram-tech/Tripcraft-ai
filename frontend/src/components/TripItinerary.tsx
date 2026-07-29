import React from 'react';
import { Card } from '../ui/Card';

interface TripItineraryProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const TripItinerary = ({ tripData, onUpdate }: TripItineraryProps) => {
  if (!tripData?.dailyItinerary || tripData.dailyItinerary.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Itinerary</h3>
        <p className="text-gray-600 text-center">No itinerary data available</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Itinerary</h3>
      <div className="space-y-4">
        {tripData.dailyItinerary.map((day: any, index: number) => (
          <div key={day.day || index} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-blue-50 px-4 py-3 font-medium text-blue-800 border-b">
              Day {day.day || index + 1}: {day.date || `Day ${index + 1}`}
            </div>
            <div className="p-4 space-y-3">
              {day.activities && day.activities.length > 0 ? (
                day.activities.map((activity: any, actIndex: number) => (
                  <div key={actIndex} className="border-l-2 border-blue-400 pl-3">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-medium text-gray-800">{activity.time || 'Flexible'}</span>
                      <span className={`px-2 py-px text-xs rounded-full ${getPriorityClass(activity.priority)}`}>
                        {activity.priority || 'medium'}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900">{activity.activity}</h4>
                    <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                    <div className="text-sm text-gray-500 space-x-3">
                      <span>📍 {activity.location || 'Location TBD'}</span>
                      <span>⏱️ {activity.duration || 'Duration TBD'}</span>
                      {activity.estimatedCost !== undefined && (
                        <span>💰 ${activity.estimatedCost}</span>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center">No activities planned for this day</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

const getPriorityClass = (priority: string | undefined) => {
  switch (priority?.toLowerCase()) {
    case 'high': return 'bg-red-100 text-red-800';
    case 'medium': return 'bg-yellow-100 text-yellow-800';
    case 'low': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};