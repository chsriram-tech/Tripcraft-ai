import React, { useState } from 'react';
import { Button } from '../ui/Button';

interface SessionManagerProps {
  tripDisplayData: any;
  onTripUpdate: (data: any) => void;
}

export const SessionManager = ({ tripDisplayData, onTripUpdate }: SessionManagerProps) => {
  const [isSaved, setIsSaved] = useState(false);
  const [saveTimeout, setSaveTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleAutoSave = () => {
    if (tripDisplayData) {
      // Update the last saved timestamp in localStorage
      const savedTrip = JSON.parse(localStorage.getItem(`trip_${window.location.pathname}`) || '{}');
      if (savedTrip.data) {
        localStorage.setItem(`trip_${window.location.pathname}`, JSON.stringify({
          data: tripDisplayData,
          timestamp: Date.now()
        }));
      }

      setIsSaved(true);
      if (saveTimeout) clearTimeout(saveTimeout);
      const timeout = setTimeout(() => {
        setIsSaved(false);
      }, 2000);
      setSaveTimeout(timeout);
    }
  };

  // Set up auto-save when data changes
  // In a real app, we'd use useEffect with tripDisplayData as dependency
  // But for simplicity, we'll call it manually when needed

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            // Manual save
            if (tripDisplayData) {
              localStorage.setItem(`trip_${window.location.pathname}`, JSON.stringify({
                data: tripDisplayData,
                timestamp: Date.now()
              }));

              setIsSaved(true);
              if (saveTimeout) clearTimeout(saveTimeout);
              const timeout = setTimeout(() => {
                setIsSaved(false);
              }, 2000);
              setSaveTimeout(timeout);
            }
          }}
          className="px-3 py-1"
        >
          Save
        </Button>
        {isSaved && (
          <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
            Saved!
          </span>
        )}
      </div>
    </div>
  );
};