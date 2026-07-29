import React from 'react';
import { Card } from '../ui/Card';

interface TransportationGuideProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const TransportationGuide = ({ tripData, onUpdate }: TransportationGuideProps) => {
  if (!tripData?.transportationGuide) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Transportation Guide</h3>
        <p className="text-gray-600 text-center">No transportation information available</p>
      </Card>
    );
  }

  const { primaryMode, options, estimatedTravelTime } = tripData.transportationGuide;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Transportation Guide</h3>
      <div className="space-y-4">
        {/* Primary Transport Mode */}
        <div className="border-b pb-3 mb-4">
          <p className="text-sm text-gray-500">Primary Transportation Mode</p>
          <p className="text-lg font-bold">{primaryMode || 'Not specified'}</p>
        </div>

        {/* Transportation Options */}
        {options && options.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Transportation Options</h4>
            <div className="space-y-3">
              {options.map((option: any, index: number) => (
                <div key={index} className="border-l-2 border-blue-400 pl-3">
                  <p className="font-medium text-gray-800">{option.type}</p>
                  <p className="text-sm text-gray-600">{option.details}</p>
                  {option.cost && (
                    <p className="text-sm text-green-600 mt-1">Cost: {option.cost}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Estimated Travel Time */}
        {estimatedTravelTime && (
          <div className="border-t pt-3">
            <p className="text-sm text-gray-500">Estimated Travel Time</p>
            <p className="text-lg font-bold">{estimatedTravelTime}</p>
          </div>
        )}
      </div>
    </Card>
  );
};