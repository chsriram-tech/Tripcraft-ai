import React from 'react';
import { Card } from '../ui/Card';

interface ProgressTrackerProps {
  tripData: any;
}

export const ProgressTracker = ({ tripData }: ProgressTrackerProps) => {
  if (!tripData || !tripData.dailyItinerary || tripData.dailyItinerary.length === 0) {
    return null;
  }

  // Calculate completion percentage
  const totalActivities = tripData.dailyItinerary.reduce((sum: number, day: any) =>
    sum + (day.activities?.length || 0), 0);

  const completedActivities = tripData.dailyItinerary.reduce((sum: number, day: any) =>
    sum + (day.activities?.filter((act: any) => act.completed).length || 0), 0);

  const completionPercentage = totalActivities > 0 ?
    Math.round((completedActivities / totalActivities) * 100) : 0;

  const completedDays = tripData.dailyItinerary.filter((day: any) =>
    day.activities && day.activities.every((act: any) => act.completed)
  ).length;

  const totalDays = tripData.dailyItinerary.length;

  return (
    <Card className="p-6 mb-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <span className="material-icons mr-2">task_alt</span>
          Trip Progress
        </h3>
        <span className="text-sm text-gray-500">
          {completedDays}/{totalDays} days completed
        </span>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Overall Completion</span>
          <span className="font-medium">{completionPercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-width duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Daily Progress */}
      <div className="space-y-2">
        {tripData.dailyItinerary.map((day: any, index: number) => {
          const dayActivities = day.activities || [];
          const completedToday = dayActivities.filter((act: any) => act.completed).length;
          const totalToday = dayActivities.length;
          const dayPercentage = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;

          return (
            <div key={index} className="p-3 bg-gray-50 rounded">
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium">Day {day.day || index + 1}</span>
                <span className="text-xs text-gray-500">
                  {completedToday}/{totalToday} activities
                </span>
              </div>
              <div className="w-full bg-gray-300 rounded-full h-1.5">
                <div
                  className="bg-green-500 h-1.5 rounded-full"
                  style={{ width: `${dayPercentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};