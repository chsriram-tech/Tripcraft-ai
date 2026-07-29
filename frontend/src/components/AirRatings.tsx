import React from 'react';
import { Card } from '../ui/Card';

interface AirRatingsProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const AirRatings = ({ tripData, onUpdate }: AirRatingsProps) => {
  if (!tripData?.aiRatings) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Travel Ratings</h3>
        <p className="text-gray-600 text-center">No AI ratings available</p>
      </Card>
    );
  }

  const {
    adventureScore,
    budgetScore,
    walkingDifficulty,
    crowdLevel,
    photographyScore,
    kidFriendlyRating,
    seniorFriendlyRating,
    rainRisk,
    safetyScore,
    carbonFootprintEstimate
  } = tripData.aiRatings;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Travel Ratings</h3>
      <p className="text-gray-600 mb-4">
        AI-generated insights to help you understand what to expect from your trip.
      </p>

      <div className="space-y-4">
        {/* Numerical Ratings */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm font-medium">Adventure Level</span>
            <div className="flex items-baseline">
              <span className="font-bold text-lg">{adventureScore}/10</span>
              <span className="ml-2 text-xs text-gray-500">(1 = low, 10 = high)</span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{ width: `${(adventureScore / 10) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between">
          <span className="text-sm font-medium">Budget Friendliness</span>
          <div className="flex items-baseline">
            <span className="font-bold text-lg">{budgetScore}/10</span>
            <span className="ml-2 text-xs text-gray-500">(1 = expensive, 10 = budget-friendly)</span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
          <div
            className="bg-green-600 h-2 rounded-full"
            style={{ width: `${(budgetScore / 10) * 100}%` }}
          />
        </div>

        <div className="flex justify-between">
          <span className="text-sm font-medium">Safety Score</span>
          <div className="flex items-baseline">
            <span className="font-bold text-lg">{safetyScore}/10</span>
            <span className="ml-2 text-xs text-gray-500">(1 = unsafe, 10 = very safe)</span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
          <div
            className="bg-red-600 h-2 rounded-full"
            style={{ width: `${(safetyScore / 10) * 100}%` }}
          />
        </div>

        <div className="flex justify-between">
          <span className="text-sm font-medium">Photography Score</span>
          <div className="flex items-baseline">
            <span className="font-bold text-lg">{photographyScore}/10</span>
            <span className="ml-2 text-xs text-gray-500">(1 = poor, 10 = excellent)</span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
          <div
            className="bg-purple-600 h-2 rounded-full"
            style={{ width: `${(photographyScore / 10) * 100}%` }}
          />
        </div>
      </div>

      {/* Categorical Ratings */}
      <div className="mt-4 pt-3 border-t border-gray-200">
        <h4 className="font-semibold text-gray-800 mb-2">Additional Ratings</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Walking Difficulty:</span>
            <span className="capitalize">{walkingDifficulty}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Crowd Level:</span>
            <span className="capitalize">{crowdLevel}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Kid Friendly:</span>
            <span className="text-sm">{kidFriendlyRating}/10</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Senior Friendly:</span>
            <span className="text-sm">{seniorFriendlyRating}/10</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Rain Risk:</span>
            <span className="capitalize">{rainRisk}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Carbon Footprint:</span>
            <span className="text-sm">{carbonFootprintEstimate}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};