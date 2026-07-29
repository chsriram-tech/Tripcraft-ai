import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface ExportPanelProps {
  tripData: any;
}

export const ExportPanel = ({ tripData }: ExportPanelProps) => {
  if (!tripData) {
    return null;
  }

  const handleExportPDF = () => {
    // In a real implementation, we would use jsPDF or similar
    alert('PDF export functionality would be implemented here');
    // For now, we'll just show a message
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tripData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "tripcraft-itinerary.json");
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleCopyItinerary = () => {
    const tripText = `
Trip to ${tripData.tripSummary?.destination || 'Unknown Destination'}
Duration: ${tripData.tripSummary?.days || 0} days
Budget: $${tripData.budgetBreakdown?.totalEstimated || 0}

Overview: ${tripData.tripSummary?.overview || 'No overview available'}

Daily Itinerary:
${tripData.dailyItinerary?.map((day: any, index: number) => `
  Day ${day.day || index + 1}:
  ${day.activities?.map((activity: any, actIndex: number) =>
    `    - ${activity.time || 'TBD'}: ${activity.activity || 'Activity'} - ${activity.location || 'TBD'}`
  ).join('\n')}
`).join('\n')}

Budget Breakdown:
  - Accommodation: $${tripData.budgetBreakdown?.breakdown?.accommodation || 0}
  - Food: $${tripData.budgetBreakdown?.breakdown?.food || 0}
  - Transportation: $${tripData.budgetBreakdown?.breakdown?.transportation || 0}
  - Activities: $${tripData.budgetBreakdown?.breakdown?.activities || 0}
  - Shopping: $${tripData.budgetBreakdown?.breakdown?.shopping || 0}
  - Emergency: $${tripData.budgetBreakdown?.breakdown?.emergency || 0}
`;

    navigator.clipboard.writeText(tripText).then(() => {
      alert('Itinerary copied to clipboard!');
    }).catch(err => {
      console.error('Failed to copy: ', err);
      alert('Failed to copy itinerary to clipboard');
    });
  };

  const handleShareLink = () => {
    // In a real implementation, we would create a shareable link
    alert('Share link functionality would be implemented here');
  };

  const printItinerary = () => {
    window.print();
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <span className="material-icons mr-2">share</span>
          Export & Share
        </h3>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0">
          <Button
            variant="outline"
            onClick={handleExportPDF}
            className="flex-1 px-4 py-2"
          >
            Export PDF
          </Button>
          <Button
            variant="outline"
            onClick={handleExportJSON}
            className="flex-1 px-4 py-2"
          >
            Export JSON
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0">
          <Button
            variant="outline"
            onClick={handleCopyItinerary}
            className="flex-1 px-4 py-2"
          >
            Copy Itinerary
          </Button>
          <Button
            variant="outline"
            onClick={printItinerary}
            className="flex-1 px-4 py-2"
          >
            Print Itinerary
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0">
          <Button
            variant="outline"
            onClick={handleShareLink}
            className="flex-1 px-4 py-2"
          >
            Share Link
          </Button>
        </div>
      </div>
    </Card>
  );
};

// Helper class for time formatting
class TimeFormatter {
  static formatTime(timeStr: string): string {
    if (!timeStr) return 'TBD';

    // Handle various time formats
    try {
      // If it's already in HH:MM format
      if (/^\d{1,2}:\d{2}$/.test(timeStr)) {
        return timeStr;
      }

      // If it's in HH:MM AM/PM format
      if (/^\d{1,2}:\d{2}\s*(AM|PM)$/i.test(timeStr)) {
        return timeStr.toUpperCase();
      }

      // Try to parse and format
      const date = new Date(`1970-01-01T${timeStr}`);
      if (!isNaN(date.getTime())) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    } catch (e) {
      // If parsing fails, return original
    }

    return timeStr;
  }
}