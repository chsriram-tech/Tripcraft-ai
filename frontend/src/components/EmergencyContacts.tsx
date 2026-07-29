import React from 'react';
import { Card } from '../ui/Card';

interface EmergencyContactsProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const EmergencyContacts = ({ tripData, onUpdate }: EmergencyContactsProps) => {
  if (!tripData?.emergencyContacts) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contacts</h3>
        <p className="text-gray-600 text-center">No emergency contact information available</p>
      </Card>
    );
  }

  const { localEmergency, police, hospital, embassy, touristHelpline } = tripData.emergencyContacts;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contacts</h3>
      <div className="space-y-3">
        {/* Local Emergency */}
        {localEmergency && (
          <div className="border-l-4 border-red-500 pl-3">
            <p className="font-medium text-red-800">Local Emergency</p>
            <p className="text-sm text-gray-700">{localEmergency}</p>
          </div>
        )}

        {/* Police */}
        {police && (
          <div className="border-l-4 border-blue-500 pl-3">
            <p className="font-medium text-blue-800">Police</p>
            <p className="text-sm text-gray-700">{police}</p>
          </div>
        )}

        {/* Hospital */}
        {hospital && (
          <div className="border-l-4 border-green-500 pl-3">
            <p className="font-medium text-green-800">Hospital</p>
            <p className="text-sm text-gray-700">{hospital}</p>
          </div>
        )}

        {/* Embassy */}
        {embassy && (
          <div className="border-l-4 border-purple-500 pl-3">
            <p className="font-medium text-purple-800">Embassy/Consulate</p>
            <p className="text-sm text-gray-700">{embassy}</p>
          </div>
        )}

        {/* Tourist Helpline */}
        {touristHelpline && (
          <div className="border-l-4 border-orange-500 pl-3">
            <p className="font-medium text-orange-800">Tourist Helpline</p>
            <p className="text-sm text-gray-700">{touristHelpline}</p>
          </div>
        )}
      </div>
    </Card>
  );
};