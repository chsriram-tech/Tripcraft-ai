import React from 'react';
import { Card } from '../ui/Card';

interface HiddenGemsProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const HiddenGems = ({ tripData, onUpdate }: HiddenGemsProps) => {
  if (!tripData?.hiddenGems || tripData.hiddenGems.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hidden Gems</h3>
        <p className="text-gray-600 text-center">No hidden gems recommendations</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Hidden Gems</h3>
      <p className="text-gray-600 mb-4">
        Discover local secrets and lesser-known spots that most tourists miss.
      </p>

      <div className="space-y-4">
        {tripData.hiddenGems.map((gem: any, index: number) => (
          <div key={index} className="border-l-4 border-blue-500 pl-4 mb-4">
            <h4 className="font-semibold text-gray-900 mb-1">{gem.name}</h4>
            <p className="text-gray-700 mb-2">{gem.description}</p>
            <div className="flex flex-wrap gap-2 text-xs">
              {gem.location && (
                <span className="bg-blue-50 text-blue-800 text-xs px-2 py-0.5 rounded">
                  {gem.location}
                </span>
              )}
              {gem.category && (
                <span className="bg-green-50 text-green-800 text-xs px-2 py-0.5 rounded">
                  {gem.category}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};