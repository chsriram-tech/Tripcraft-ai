import React from 'react';
import { Card } from '../ui/Card';

interface WeatherCardProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const WeatherCard = ({ tripData, onUpdate }: WeatherCardProps) => {
  if (!tripData?.weatherInfo) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Information</h3>
        <p className="text-gray-600 text-center">No weather information available</p>
      </Card>
    );
  }

  const { expectedTemperature, rainProbability, humidity, packingAdvice, weatherAlerts } = tripData.weatherInfo;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Information</h3>
      <div className="space-y-4">
        {/* Weather Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="border rounded-lg p-3">
            <p className="text-sm text-gray-500">Temperature</p>
            <p className="text-xl font-bold">{expectedTemperature || 'N/A'}</p>
          </div>
          <div className="border rounded-lg p-3">
            <p className="text-sm text-gray-500">Rain Chance</p>
            <p className="text-xl font-bold">{rainProbability || 'N/A'}</p>
          </div>
          <div className="border rounded-lg p-3">
            <p className="text-sm text-gray-500">Humidity</p>
            <p className="text-xl font-bold">{humidity || 'N/A'}</p>
          </div>
        </div>

        {/* Packing Advice */}
        {packingAdvice && packingAdvice.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Packing Advice</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {packingAdvice.map((advice: string, index: number) => (
                <li key={index} className="text-gray-700">{advice}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Weather Alerts */}
        {weatherAlerts && weatherAlerts.length > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <h4 className="font-semibold text-yellow-800 mb-2">Weather Alerts</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {weatherAlerts.map((alert: string, index: number) => (
                <li key={index} className="text-yellow-800">{alert}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  );
};