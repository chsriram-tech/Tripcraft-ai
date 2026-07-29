import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Alert } from '../components/ui/Alert';
import { Skeleton } from '../components/ui/Skeleton';
import { TripItinerary } from '../components/TripItinerary';
import { BudgetCard } from '../components/BudgetCard';
import { PackingChecklist } from '../components/PackingChecklist';
import { FoodRecommendations } from '../components/FoodRecommendations';
import { HiddenGems } from '../components/HiddenGems';
import { SafetyTips } from '../components/SafetyTips';
import { WeatherCard } from '../components/WeatherCard';
import { TransportationGuide } from '../components/TransportationGuide';
import { TravelEtiquette } from '../components/TravelEtiquette';
import { EmergencyContacts } from '../components/EmergencyContacts';
import { TravelTips } from '../components/TravelTips';
import { AirRatings } from '../components/AirRatings';
import { RefinementOptions } from '../components/RefinementOptions';
import { ProgressTracker } from '../components/ProgressTracker';
import { NotesPanel } from '../components/NotesPanel';
import { ExportPanel } from '../components/ExportPanel';

export const TripViewPage = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();

  const [tripData, setTripData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load trip data from localStorage
  // In a real app, this would come from an API
  useEffect(() => {
    const loadTripData = async () => {
      if (id) {
        setLoading(true);
        setError(null);

        try {
          // Get trip from saved trips
          const trips = JSON.parse(localStorage.getItem('savedTrips') || '[]');
          const trip = trips.find((t: any) => t.id === id);

          if (trip) {
            setTripData(trip.data);
          } else {
            // Try to find by name if ID not found
            const tripByName = trips.find((t: any) => t.name === decodeURIComponent(id || ''));
            if (tripByName) {
              setTripData(tripByName.data);
            } else {
              throw new Error('Trip not found');
            }
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : 'An unknown error occurred');
          setTripData(null);
        } finally {
          setLoading(false);
        }
      } else {
        navigate('/');
      }
    };

    loadTripData();
  }, [id, navigate]);

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-[calc(100vh-14rem)]">
          <div className="flex flex-col items-center py-12">
            <div className="animate-pulse h-96 w-3/4 bg-gray-200 rounded-lg mb-6"></div>
            <div className="animate-pulse h-8 w-1/2 bg-gray-200 rounded-lg mb-2"></div>
            <div className="animate-pulse h-8 w-1/3 bg-gray-200 rounded-lg mb-2"></div>
            <div className="animate-pulse h-8 w-1/2 bg-gray-200 rounded-lg mb-2"></div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <main className="min-h-[calc(100vh-14rem)] py-12">
          <div className="max-w-4xl mx-auto px-4">
            <Alert variant="destructive">
              <h3 className="font-semibold">Error Loading Trip</h3>
              <p className="mt-2">{error}</p>
              <Button onClick={() => navigate('/saved')}>Go Back to Saved Trips</Button>
            </Alert>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!tripData) {
    return (
      <>
        <Header />
        <main className="min-h-[calc(100vh-14rem)] py-12">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Trip Data</h2>
            <p className="text-gray-600 mb-6">Unable to load trip data. Please try again.</p>
            <Button onClick={() => navigate('/saved')}>Go Back to Saved Trips</Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-[calc(100vh-14rem)]">
        {/* Mobile View - Tabbed Interface */}
        <div className="hidden md:block">
          {/* Desktop View - Sidebar + Main Content */}
          <div className="flex h-[calc(100vh-14rem)]">
            {/* Sidebar - Navigation */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col p-4 overflow-y-auto">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {tripData.tripSummary.destination} Trip
                  </h3>
                  <p className="text-sm text-gray-500">
                    {tripData.tripSummary.duration} days • {tripData.tripSummary.budget} budget
                  </p>
                </div>
              </div>

              <nav className="space-y-2 mb-8">
                <button
                  onClick={() => { /* Scroll to section */ }}
                  className="flex w-full items-center px-3 py-2 text-left text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Overview</span>
                </button>

                <button
                  onClick={() => { /* Scroll to section */ }}
                  className="flex w-full items-center px-3 py-2 text-left text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
                  </svg>
                  <span>Itinerary</span>
                </button>

                <button
                  onClick={() => { /* Scroll to section */ }}
                  className="flex w-full items-center px-3 py-2 text-left text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 10c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z" />
                  </svg>
                  <span>Budget</span>
                </button>

                <button
                  onClick={() => { /* Scroll to section */ }}
                  className="flex w-full items-center px-3 py-2 text-left text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 014.438 0V5a1 1 0 00-1-1H2a1 1 0 00-1 1v12c0 .734.413 1.312.945 1.487A10.074 10.074 0 015 13c-.578.093-1.15.18-1.701.256-.65.09-1.104.289-1.465.578-.36.289-.574.738-.574 1.243v.07c0 .414.336.756.75.756h4.164c2.987 0 5.404-2.425 5.404-5.413V9a1 1 0 00-1-1h-3.17a1 1 0 01-.707-.293l-1.414-1.414A1 1 0 008 5.414V4a1 1 0 00-1-1H5a1 1 0 00-1 0c0 .999.897l-.354.893a2 2 0 00-.293.707l-.707.707A2 2 0 003 9.414v3.586a2 2 0 00.586 1.414l1.414-1.414a1 1 0 01.707-.293H7a1 1 0 00-1 1v2z" />
                  </svg>
                  <span>Packing</span>
                </button>

                {/* More navigation items would go here */}
              </nav>

              <div className="mt-auto pt-4">
                <Button
                  variant="outline"
                  onClick={() => navigate('/')}
                  className="w-full"
                >
                  New Trip
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => {/* Handle edit trip */}}
                  className="w-full mt-2"
                >
                  Edit Trip
                </Button>
              </div>
            </aside>

            {/* Main Content */}
            <section className="flex-1 p-6 overflow-y-auto">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {tripData.tripSummary.destination} Trip
                </h1>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span>{tripData.tripSummary.duration} days</span>
                  <span>${tripData.tripSummary.budget} budget</span>
                  <span>{tripData.tripSummary.travelStyle}</span>
                  <span>{tripData.tripSummary.groupType}</span>
                </div>
              </div>

              {/* Progress Tracker */}
              <div className="mb-8">
                <ProgressTracker tripData={tripData} />
              </div>

              {/* Trip Overview Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Summary Card */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Overview</h3>
                  <p className="text-gray-600">{tripData.tripSummary.overview}</p>
                </div>

                {/* Budget Card */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Estimated:</span>
                      <span className="font-medium">${tripData.budgetBreakdown.totalEstimated}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Per Day:</span>
                      <span className="font-medium">$${(tripData.budgetBreakdown.totalEstimated / tripData.tripSummary.duration).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Ratings Card */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Ratings</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Adventure:</span>
                      <span className="font-medium">{tripData.aiRatings.adventureScore}/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Budget:</span>
                      <span className="font-medium">{tripData.aiRatings.budgetScore}/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Safety:</span>
                      <span className="font-medium">{tripData.aiRatings.safetyScore}/10</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content Sections */}
              <div className="space-y-8">
                {/* Itinerary Section */}
                <section id="itinerary">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Daily Itinerary</h2>
                  <TripItinerary tripData={tripData} />
                </section>

                {/* Budget Section */}
                <section id="budget">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Budget Breakdown</h2>
                  <BudgetCard tripData={tripData} />
                </section>

                {/* Packing Checklist */}
                <section id="packing">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Packing Checklist</h2>
                  <PackingChecklist tripData={tripData} />
                </section>

                {/* Food Recommendations */}
                <section id="food">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Food Recommendations</h2>
                  <FoodRecommendations tripData={tripData} />
                </section>

                {/* Hidden Gems */}
                <section id="hidden-gems">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Hidden Gems</h2>
                  <HiddenGems tripData={tripData} />
                </section>

                {/* Safety Tips */}
                <section id="safety">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Safety Tips</h2>
                  <SafetyTips tripData={tripData} />
                </section>

                {/* Weather */}
                <section id="weather">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Weather Information</h2>
                  <WeatherCard tripData={tripData} />
                </section>

                {/* Transportation */}
                <section id="transportation">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Transportation Guide</h2>
                  <TransportationGuide tripData={tripData} />
                </section>

                {/* Travel Etiquette */}
                <section id="etiquette">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Travel Etiquette</h2>
                  <TravelEtiquette tripData={tripData} />
                </section>

                {/* Emergency Contacts */}
                <section id="emergency">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Emergency Contacts</h2>
                  <EmergencyContacts tripData={tripData} />
                </section>

                {/* Travel Tips */}
                <section id="tips">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Travel Tips</h2>
                  <TravelTips tripData={tripData} />
                </section>

                {/* AI Ratings */}
                <section id="ratings">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">AI Travel Ratings</h2>
                  <AirRatings tripData={tripData} />
                </section>

                {/* Refinement Options */}
                <section id="refinement">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Refine Your Trip</h2>
                  <RefinementOptions tripData={tripData} onRefine={(refinedData) => {
                    // Update the trip data with refined version
                    setTripData(refinedData);
                  }} />
                </section>

                {/* Notes */}
                <section id="notes">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Travel Notes</h2>
                  <NotesPanel tripData={tripData} onNoteUpdate={(note) => {
                    // Update notes in trip data
                    // This would typically update state or call an API
                  }} />
                </section>

                {/* Export Options */}
                <section id="export">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Export & Share</h2>
                  <ExportPanel tripData={tripData} />
                </section>
              </div>
            </section>
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          {/* Mobile tabbed interface would go here */}
          <div className="p-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {tripData.tripSummary.destination} Trip
            </h1>

            {/* Mobile tabs */}
            <div className="mb-4 border-b border-gray-200 pb-2">
              <button
                className="mr-4 px-3 py-2 text-sm font-medium border-b-2 border-blue-500 text-blue-600"
              >
                Itinerary
              </button>
              <button
                className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700"
              >
                Budget
              </button>
              <button
                className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700"
              >
                Packing
              </button>
              {/* More tabs */}
            </div>

            {/* Tab content would go here */}
            <div className="space-y-6">
              {/* Simplified mobile view showing key sections */}
              <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Daily Itinerary</h2>
                <TripItinerary tripData={tripData} />
              </section>

              <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Budget Breakdown</h2>
                <BudgetCard tripData={tripData} />
              </section>

              <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Packing Checklist</h2>
                <PackingChecklist tripData={tripData} />
              </section>

              {/* Add more sections as needed for mobile */}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="w-full mb-2"
              >
                New Trip
              </Button>

              <Button
                variant="secondary"
                onClick={() => {/* Handle edit */}}
                className="w-full mb-2"
              >
                Edit Trip
              </Button>

              <Button
                variant="primary"
                onClick={() => {/* Handle share/export */}}
                className="w-full"
              >
                Share Trip
              </Button>
            </div>
          </div>
        </div>

        {/* Session Manager (floating button) - would be positioned fixed in actual implementation */}
        {/* <SessionManager /> */}
      </main>
      <Footer />
    </>
  );
};
