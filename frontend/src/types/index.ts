// src/types/index.ts
export interface Activity {
  id?: string;
  time: string;
  activity: string;
  description: string;
  location: string;
  duration: string;
  estimatedCost: number;
  transport: string;
  priority: 'high' | 'medium' | 'low';
  completed?: boolean;
  favorite?: boolean;
  notes?: string;
}

export interface DayItinerary {
  day: number;
  date: string;
  activities: Activity[];
}

export interface BudgetBreakdown {
  totalEstimated: number;
  currency: string;
  breakdown: {
    accommodation: number;
    food: number;
    transportation: number;
    activities: number;
    shopping: number;
    emergency: number;
  };
}

export interface PackingItem {
  item: string;
  category: string;
  essential: boolean;
  packed: boolean;
}

export interface FoodRecommendations {
  mustTry: string[];
  streetFood: string[];
  vegetarianOptions: string[];
  desserts: string[];
  localRestaurants: string[];
}

export interface HiddenGem {
  name: string;
  description: string;
  location: string;
  category: string;
}

export interface SafetyTip {
  tip: string;
  category: string;
}

export interface WeatherInfo {
  expectedTemperature: string;
  rainProbability: string;
  humidity: string;
  packingAdvice: string[];
  weatherAlerts: string[];
}

export interface TransportationOption {
  type: string;
  description: string;
  cost: string;
}

export interface TransportationGuide {
  primaryMode: string;
  options: TransportationOption[];
  estimatedTravelTime: string;
}

export interface TravelEtiquette {
  dressCode: string;
  greetings: string;
  tipping: string;
  photography: string;
  dining: string;
}

export interface EmergencyContact {
  localEmergency: string;
  police: string;
  hospital: string;
  embassy: string;
  touristHelpline: string;
}

export interface AIRatings {
  adventureScore?: number;
  culturalScore?: number;
  foodScore?: number;
  relaxationScore?: number;
  walkingDifficulty?: string;
  crowdLevel?: string;
  photographyScore?: number;
  kidFriendlyRating?: number;
  seniorFriendlyRating?: number;
  rainRisk?: string;
  safetyScore?: number;
  carbonFootprintEstimate?: string;
  [key: string]: string | number | undefined;
}

export interface TripData {
  destination: string;
  days: number;
  summary: string;
  dailyItinerary: DayItinerary[];
  budgetBreakdown: BudgetBreakdown;
  packingChecklist: PackingItem[];
  foodRecommendations: FoodRecommendations;
  hiddenGems: HiddenGem[];
  safetyTips: SafetyTip[];
  weatherInfo: WeatherInfo;
  transportationGuide: TransportationGuide;
  travelEtiquette: TravelEtiquette;
  emergencyContacts: EmergencyContact;
  travelTips: string[];
  aiRatings: AIRatings;
}

// Place search result types
export interface PlaceResult {
  id: number;
  name: string;
  description: string;
  rating: number;
  reviewCount: number;
  priceLevel: number;
  types: string[];
  address: string;
  openingHours: {
    openNow: boolean;
    periods: Array<{
      open: { day: number; time: string };
      close: { day: number; time: string };
    }>;
  };
  photos: string[];
  location: {
    lat: number;
    lng: number;
  };
}

// Chat message types
export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface ChatResponse {
  response: string;
  timestamp: string;
  conversationId: string;
  suggestions: string[];
}

// Refinement types
export type RefinementType =
  | 'reduce_budget'
  | 'add_nightlife'
  | 'add_adventure'
  | 'add_shopping'
  | 'add_beaches'
  | 'replace_activity'
  | 'increase_relaxation'
  | 'reduce_walking'
  | 'add_cafes'
  | 'add_photography_spots';

// Saved trip type
export interface SavedTrip {
  id: string;
  tripData: TripData;
  savedAt: string;
}
