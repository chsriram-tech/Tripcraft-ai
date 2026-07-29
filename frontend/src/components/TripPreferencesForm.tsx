import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Card } from '../ui/Card';
import { searchPlaces } from '../services/api';

interface TripPreferencesFormProps {
  initialData?: any;
  onSave: (data: any) => void;
  onCancel: () => void;
}

export const TripPreferencesForm = ({ initialData, onSave, onCancel }: TripPreferencesFormProps) => {
  const [formData, setFormData] = useState({
    destination: initialData?.tripSummary?.destination || '',
    duration: initialData?.tripSummary?.days ? String(initialData.tripSummary.days) : '',
    budget: initialData?.tripSummary?.budget ? String(initialData.tripSummary.budget) : '',
    travelStyle: initialData?.tripSummary?.travelStyle || '',
    groupType: initialData?.tripSummary?.groupType || '',
    transportationPreference: '',
    accommodationType: '',
    foodPreference: '',
    accessibility: '',
    travelPace: '',
    // Additional fields can be added as needed
  });

  const [searchResults, setSearchResults] = useState<Array<any>>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = async () => {
    if (!searchQuery.trim() || !formData.destination) {
      alert('Please enter both a search query and destination');
      return;
    }

    setSearchLoading(true);
    try {
      const results = await searchPlaces(searchQuery, formData.destination);
      setSearchResults(results.results || []);
    } catch (error) {
      console.error('Search error:', error);
      alert('Failed to search places. Please try again.');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here we would typically validate and then call onSave with enhanced data
    // For now, we'll just pass the form data through
    onSave(formData);
  };

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Trip Preferences</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
            <Input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="e.g., Japan, Paris, Bali"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration (days)</label>
            <Input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g., 7"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Budget (USD)</label>
            <Input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="e.g., 3000"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Travel Style</label>
            <Input
              type="text"
              name="travelStyle"
              value={formData.travelStyle}
              onChange={handleChange}
              placeholder="e.g., Adventure, Luxury, Budget"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Group Type</label>
            <Input
              type="text"
              name="groupType"
              value={formData.groupType}
              onChange={handleChange}
              placeholder="e.g., Solo, Couple, Family, Friends"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Transportation Preference</label>
            <Input
              type="text"
              name="transportationPreference"
              value={formData.transportationPreference}
              onChange={handleChange}
              placeholder="e.g., Public Transport, Rental Car, Taxi"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Accommodation Type</label>
            <Input
              type="text"
              name="accommodationType"
              value={formData.accommodationType}
              onChange={handleChange}
              placeholder="e.g., Hotel, Hostel, Airbnb"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Food Preference</label>
            <Input
              type="text"
              name="foodPreference"
              value={formData.foodPreference}
              onChange={handleChange}
              placeholder="e.g., Vegetarian, Seafood, Street Food"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Accessibility Needs</label>
            <Input
              type="text"
              name="accessibility"
              value={formData.accessibility}
              onChange={handleChange}
              placeholder="e.g., Wheelchair Access, Visual Assistance"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Travel Pace</label>
            <Input
              type="text"
              name="travelPace"
              value={formData.travelPace}
              onChange={handleChange}
              placeholder="e.g., Relaxed, Moderate, Fast-paced"
            />
          </div>
        </div>

        {/* Place Search Section */}
        <div className="border-t pt-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Discover Places</h3>
          <div className="flex flex-col sm:flex-row sm:items-end sm:gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search for attractions, restaurants, etc.</label>
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g., Eiffel Tower, sushi restaurants, beaches"
              />
            </div>
            <Button
              variant="secondary"
              onClick={handleSearch}
              disabled={searchLoading || !searchQuery.trim() || !formData.destination}
              className="w-full sm:w-auto"
            >
              {searchLoading ? 'Searching...' : 'Search Places'}
            </Button>
          </div>

          {searchResults.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-medium text-gray-700">Search Results:</h4>
              <div className="space-y-2">
                {searchResults.map((place: any, index: number) => (
                  <div key={index} className="border rounded-lg p-3 bg-gray-50">
                    <h5 className="font-semibold">{place.name}</h5>
                    <p className="text-sm text-gray-600">{place.description}</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">Rating: {place.rating}/5</span>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Reviews: {place.reviewCount}</span>
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">${'$'.repeat(place.priceLevel || 0)}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">📍 {place.address}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes / Preferences</label>
          <Textarea
            rows="4"
            placeholder="Any additional details about your trip preferences..."
            value={formData.duration} // Using duration as placeholder for now, would need a separate notes field
            onChange={(e) => {
              // In a real implementation, we'd have a separate notes field
              // setFormData(prev => ({...prev, notes: e.target.value}));
            }}
          />
        </div>

        <div className="flex justify-end space-x-3 mt-6">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} className="px-6">
            Save Preferences
          </Button>
        </div>
      </form>
    </Card>
  );
};