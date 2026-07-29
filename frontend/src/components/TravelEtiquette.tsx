import React from 'react';
import { Card } from '../ui/Card';

interface TravelEtiquetteProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const TravelEtiquette = ({ tripData, onUpdate }: TravelEtiquetteProps) => {
  if (!tripData?.travelEtiquette) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Travel Etiquette</h3>
        <p className="text-gray-600 text-center">No etiquette information available</p>
      </Card>
    );
  }

  const { dressCode, greetings, tipping, photography, dining } = tripData.travelEtiquette;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Travel Etiquette</h3>
      <div className="space-y-4">
        {/* Dress Code */}
        {dressCode && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">Dress Code</h4>
            <p className="text-sm text-gray-700">{dressCode}</p>
          </div>
        )}

        {/* Greetings */}
        {greetings && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">Greetings</h4>
            <p className="text-sm text-gray-700">{greetings}</p>
          </div>
        )}

        {/* Tipping */}
        {tipping && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">Tipping Customs</h4>
            <p className="text-sm text-gray-700">{tipping}</p>
          </div>
        )}

        {/* Photography */}
        {photography && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">Photography Etiquette</h4>
            <p className="text-sm text-gray-700">{photography}</p>
          </div>
        )}

        {/* Dining */}
        {dining && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">Dining Etiquette</h4>
            <p className="text-sm text-gray-700">{dining}</p>
          </div>
        )}
      </div>
    </Card>
  );
};