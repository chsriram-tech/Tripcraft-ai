import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Textarea } from '../ui/Textarea';

interface NotesPanelProps {
  tripData: any;
  onNoteUpdate?: (note: string) => void;
}

export const NotesPanel = ({ tripData, onNoteUpdate }: NotesPanelProps) => {
  const [notes, setNotes] = useState(tripData?.notes || '');

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
    if (onNoteUpdate) {
      onNoteUpdate(e.target.value);
    }
  };

  const handleSaveNotes = () => {
    if (onNoteUpdate) {
      onNoteUpdate(notes);
    }
    alert('Notes saved!');
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <span className="material-icons mr-2">note</span>
          Travel Notes
        </h3>
        <Button variant="outline" size="sm" onClick={handleSaveNotes} className="px-3 py-1">
          Save
        </Button>
      </div>

      <Textarea
        placeholder="Add notes about your trip, memories, restaurant recommendations, etc..."
        value={notes}
        onChange={handleNotesChange}
        rows="6"
        className="w-full mb-4"
      />

      <div className="text-xs text-gray-500 flex justify-between">
        <span>{notes.length} characters</span>
        <span>{Math.max(0, 500 - notes.length)} characters remaining</span>
      </div>
    </Card>
  );
};