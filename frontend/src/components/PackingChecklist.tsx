import React from 'react';
import { Card } from '../ui/Card';
import { Checkbox } from '../ui/Checkbox';

interface PackingChecklistProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const PackingChecklist = ({ tripData, onUpdate }: PackingChecklistProps) => {
  if (!tripData?.packingChecklist || tripData.packingChecklist.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Packing Checklist</h3>
        <p className="text-gray-600 text-center">No packing list available</p>
      </Card>
    );
  }

  const [checklist, setChecklist] = React.useState(tripData.packingChecklist);

  const toggleItem = (index: number) => {
    const newChecklist = [...checklist];
    newChecklist[index] = {
      ...newChecklist[index],
      packed: !newChecklist[index].packed
    };
    setChecklist(newChecklist);

    // Update trip data if callback provided
    if (onUpdate) {
      const updatedTripData = {
        ...tripData,
        packingChecklist: newChecklist
      };
      onUpdate(updatedTripData);
    }
  };

  const addItem = () => {
    const newItem = {
      item: `New Item ${checklist.length + 1}`,
      category: 'other',
      essential: false,
      packed: false
    };
    const newChecklist = [...checklist, newItem];
    setChecklist(newChecklist);

    if (onUpdate) {
      const updatedTripData = {
        ...tripData,
        packingChecklist: newChecklist
      };
      onUpdate(updatedTripData);
    }
  };

  const removeItem = (index: number) => {
    if (checklist.length <= 1) return; // Keep at least one item

    const newChecklist = checklist.filter((_, i) => i !== index);
    setChecklist(newChecklist);

    if (onUpdate) {
      const updatedTripData = {
        ...tripData,
        packingChecklist: newChecklist
      };
      onUpdate(updatedTripData);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Packing Checklist</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={addItem}
          className="px-3 py-1"
        >
          Add Item
        </Button>
      </div>

      <div className="space-y-3">
        {checklist.map((item: any, index: number) => (
          <div key={index} className="flex items-start space-x-3">
            <Checkbox
              checked={item.packed}
              onChange={() => toggleItem(index)}
              className="flex-shrink-0 mt-1"
            />
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-start">
                <span className="font-medium">{item.item}</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{item.category}</span>
              </div>
              {item.essential && (
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                  Essential
                </span>
              )}
              <div className="flex justify-end text-sm text-gray-500">
                <button
                  onClick={() => removeItem(index)}
                  className="text-red-500 hover:text-red-700 underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {checklist.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-200">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Completed:</span>
            <span>{checklist.filter((item: any) => item.packed).length}/{checklist.length}</span>
          </div>
        </div>
      )}
    </Card>
  );
};

// Import Button here to avoid circular dependency issues
import { Button } from '../ui/Button';