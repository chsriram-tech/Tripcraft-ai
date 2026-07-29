import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface RefinementOptionsProps {
  tripData: any;
  onRefine: (refinedData: any) => void;
}

export const RefinementOptions = ({ tripData, onRefine }: RefinementOptionsProps) => {
  if (!tripData) {
    return null;
  }

  const handleRefine = async (refinementType: string) => {
    try {
      // Call the backend refine endpoint
      const response = await fetch('/api/refine-trip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tripData: tripData,
          refinement: refinementType
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const refinedData = await response.json();

      // Check if we got an error response
      if (refinedData.error) {
        throw new Error(refinedData.error);
      }

      // Call the callback with refined data
      onRefine(refinedData);
    } catch (error) {
      console.error('Refinement error:', error);
      alert(`Failed to refine trip: ${error.message}`);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <span className="material-icons mr-2">tune</span>
          Refine Your Trip
        </h3>
      </div>

      <p className="text-gray-600 mb-4">
        Make specific adjustments to your trip without regenerating the entire itinerary.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Button
          variant="outline"
          onClick={() => handleRefine('reduce_budget')}
          className="w-full"
        >
          Reduce Budget
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('add_nightlife')}
          className="w-full"
        >
          Add Nightlife
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('add_shopping')}
          className="w-full"
        >
          Add Shopping
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('add_adventure')}
          className="w-full"
        >
          Add Adventure
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('add_beaches')}
          className="w-full"
        >
          Add Beaches
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('replace_activity')}
          className="w-full"
        >
          Replace Activity
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('increase_relaxation')}
          className="w-full"
        >
          More Relaxation
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('reduce_walking')}
          className="w-full"
        >
          Less Walking
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('add_cafes')}
          className="w-full"
        >
          Add Cafes
        </Button>
        <Button
          variant="outline"
          onClick={() => handleRefine('add_photography_spots')}
          className="w-full"
        >
          Photo Spots
        </Button>
      </div>
    </Card>
  );
};