import React from 'react';
import { Card } from '../ui/Card';

interface FoodRecommendationsProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const FoodRecommendations = ({ tripData, onUpdate }: FoodRecommendationsProps) => {
  if (!tripData?.foodRecommendations) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Food Recommendations</h3>
        <p className="text-gray-600 text-center">No food recommendations available</p>
      </Card>
    );
  }

  const { mustTry, streetFood, vegetarianOptions, desserts, localRestaurants } = tripData.foodRecommendations;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Food Recommendations</h3>
      <div className="space-y-6">
        {/* Must Try Foods */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Must Try Foods</h4>
          {mustTry && mustTry.length > 0 ? (
            <ul className="list-disc list-inside space-y-1">
              {mustTry.map((item: string, index: number) => (
                <li key={index} className="text-gray-700">{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center">No must-try foods listed</p>
          )}
        </div>

        {/* Street Food */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Street Food</h4>
          {streetFood && streetFood.length > 0 ? (
            <ul className="list-disc list-inside space-y-1">
              {streetFood.map((item: string, index: number) => (
                <li key={index} className="text-gray-700">{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center">No street food recommendations</p>
          )}
        </div>

        {/* Vegetarian Options */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Vegetarian Options</h4>
          {vegetarianOptions && vegetarianOptions.length > 0 ? (
            <ul className="list-disc list-inside space-y-1">
              {vegetarianOptions.map((item: string, index: number) => (
                <li key={index} className="text-gray-700">{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center">No vegetarian options listed</p>
          )}
        </div>

        {/* Desserts */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Desserts</h4>
          {desserts && desserts.length > 0 ? (
            <ul className="list-disc list-inside space-y-1">
              {desserts.map((item: string, index: number) => (
                <li key={index} className="text-gray-700">{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center">No dessert recommendations</p>
          )}
        </div>

        {/* Local Restaurants */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Local Restaurants</h4>
          {localRestaurants && localRestaurants.length > 0 ? (
            <ul className="list-disc list-inside space-y-1">
              {localRestaurants.map((item: string, index: number) => (
                <li key={index} className="text-gray-700">{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center">No local restaurant recommendations</p>
          )}
        </div>
      </div>
    </Card>
  );
};