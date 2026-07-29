import React from 'react';
import { Card } from '../ui/Card';

interface SafetyTipsProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const SafetyTips = ({ tripData, onUpdate }: SafetyTipsProps) => {
  if (!tripData?.safetyTips || tripData.safetyTips.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Safety Tips</h3>
        <p className="text-gray-600 text-center">No safety tips available</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Safety Tips</h3>
      <p className="text-gray-600 mb-4">
        Important safety information for your trip.
      </p>

      <div className="space-y-3">
        {tripData.safetyTips.map((tip: any, index: number) => (
          <div key={index} className="border-l-4 border-red-500 pl-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <span className="block w-2 h-2 bg-red-600 rounded-full mt-1"></span>
              </div>
              <div className="ml-3">
                <p className="text-gray-800">{tip.tip}</p>
                {tip.category && (
                  <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-red-50 text-red-800 rounded">
                    {tip.category}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};