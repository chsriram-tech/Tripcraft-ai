import React from 'react';
import { Card } from '../ui/Card';

interface TravelTipsProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const TravelTips = ({ tripData, onUpdate }: TravelTipsProps) => {
  if (!tripData?.travelTips || tripData.travelTips.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Travel Tips</h3>
        <p className="text-gray-600 text-center">No travel tips available</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Travel Tips</h3>
      <div className="space-y-3">
        {tripData.travelTips.map((tip: string, index: number) => (
          <div key={index} className="border-l-4 border-green-500 pl-3">
            <p className="text-gray-800">• {tip}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};