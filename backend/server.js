const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const Groq = require('groq-sdk');

const app = express();
const PORT = process.env.PORT || 5001;

const allowedOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// Middleware
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin not allowed by CORS'));
  }
}));
app.use(express.json());
app.use('/api', rateLimit({
  windowMs: 60 * 1000,
  max: 80,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests. Please wait a moment before trying again.'
  }
}));

app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: 'TripCraft AI Backend is running',
    endpoints: {
      health: '/api/health',
      generateTrip: 'POST /api/generate-trip',
      refineTrip: 'POST /api/refine-trip',
      searchPlaces: 'POST /api/search-places',
      chat: 'POST /api/chat'
    }
  });
});

// Mock data with more human-like variety and realism
const mockData = {
  // Japan trip - culturally rich example
  japan: {
    destination: "Kyoto, Japan",
    days: 4,
    summary: "Discover the heart of traditional Japan where ancient temples meet modern innovation. This itinerary balances serene mornings at UNESCO sites with vibrant evenings in Gion district, perfect for travelers seeking both contemplation and cultural immersion.",
    dailyItinerary: [
      {
        day: 1,
        date: "2026-08-15",
        activities: [
          {
            time: "8:30 AM",
            activity: "Fushimi Inari Shrine",
            description: "Begin at sunrise to beat crowds and hike through thousands of vermilion torii gates. The mountain trails offer peaceful moments for reflection.",
            location: "Fushimi Inari Taisha",
            duration: "3 hours",
            estimatedCost: 0,
            transport: "JR Nara Line to Inari Station",
            priority: "high"
          },
          {
            time: "1:00 PM",
            activity: "Nishiki Market Lunch",
            description: "Explore Kyoto's 'kitchen' where locals shop for fresh produce, pickles, and specialty ingredients. Try grilled scallop skewers and matcha sweets.",
            location: "Nishiki Market",
            duration: "2 hours",
            estimatedCost: 15,
            transport: "Taxi or bus",
            priority: "medium"
          },
          {
            time: "4:00 PM",
            activity: "Gion District Walk",
            description: "Wander through historic streets where you might spot a geisha hurrying to an appointment. Visit traditional machiya houses now housing boutiques and tea rooms.",
            location: "Gion",
            duration: "2 hours",
            estimatedCost: 0,
            transport: "Walk",
            priority: "high"
          }
        ]
      },
      {
        day: 2,
        date: "2026-08-16",
        activities: [
          {
            time: "9:00 AM",
            activity: "Kinkaku-ji (Golden Pavilion)",
            description: "Visit this stunning Zen temple covered in gold leaf, reflecting beautifully in its surrounding pond. Best viewed in morning light.",
            location: "Kinkaku-ji",
            duration: "1.5 hours",
            estimatedCost: 5,
            transport: "Bus #101 or #205",
            priority: "high"
          },
          {
            time: "11:30 AM",
            activity: "Ryoan-ji Rock Garden",
            description: "Contemplate Japan's most famous rock garden - 15 stones arranged so that only 14 are visible from any single viewpoint.",
            location: "Ryoan-ji Temple",
            duration: "45 minutes",
            estimatedCost: 5,
            transport: "Bus or walk",
            priority: "medium"
          },
          {
            time: "2:00 PM",
            activity: "Nijo Castle Exploration",
            description: "Walk the 'nightingale floors' that chirp when stepped on - a clever security feature from the Tokugawa shogunate era.",
            location: "Nijo Castle",
            duration: "2 hours",
            estimatedCost: 8,
            transport: "Bus or taxi",
            priority: "high"
          }
        ]
      }
    ],
    budgetBreakdown: {
      totalEstimated: 650,
      currency: "USD",
      breakdown: {
        accommodation: 280,
        food: 120,
        transportation: 60,
        activities: 45,
        shopping: 75,
        emergency: 70
      }
    },
    packingChecklist: [
      { item: "Comfortable walking shoes", category: "footwear", essential: true, packed: false },
      { item: "Light jacket for evenings", category: "clothing", essential: true, packed: false },
      { item: "Portable Wi-Fi router", category: "electronics", essential: false, packed: false },
      { item: "Small gift boxes (omiyage)", category: "culture", essential: false, packed: false },
      { item: "Japanese phrasebook", category: "materials", essential: true, packed: false }
    ],
    foodRecommendations: {
      mustTry: ["Kaiseki ryori (traditional multi-course meal)", "Matcha desserts", "Yudofu (tofu hot pot)", "Takoyaki street snacks"],
      streetFood: ["Taiyaki (fish-shaped cakes)", "Dango (sweet dumplings)", "Yakiimo (roasted sweet potato)"],
      vegetarianOptions: ["Shojin ryori (Buddhist temple cuisine)", "Vegetable tempura", "Agedashi tofu"],
      desserts: ["Mochi ice cream", "Warabi mochi", "Anmitsu (jelly with fruit and beans)"],
      localRestaurants: ["Gion Tanto (yakitori)", "Omen (udon)", "Nishiki Warai (market street food)", "Hyotei (300-year-old tea house)"]
    },
    hiddenGems: [
      {
        name: "Philosopher's Path",
        description: "A stone path following a canal lined with hundreds of cherry trees. Especially magical during sakura season but beautiful year-round.",
        location: "Higashiyama district",
        category: "Nature"
      },
      {
        name: "Tofukuji Temple Gardens",
        description: "Less crowded than other famous temples, featuring four distinct gardens representing different seasons.",
        location: "Higashiyama ward",
        category: "Culture"
      }
    ],
    safetyTips: [
      {
        tip: "Carry cash - many traditional establishments don't accept credit cards",
        category: "Money"
      },
      {
        tip: "Remove shoes when entering temples, traditional restaurants, and some accommodations",
        category: "Customs"
      },
      {
        tip: "Learn basic bowing etiquette - a slight nod shows respect in most situations",
        category: "Culture"
      }
    ],
    weatherInfo: {
      expectedTemperature: "68°F - 82°F (20°C - 28°C)",
      rainProbability: "15%",
      humidity: "60%",
      packingAdvice: [
        "Pack layers - temples can be cool even in summer",
        "Bring reusable shopping bags for market purchases",
        "Don't forget toiletries - some traditional inns provide minimal amenities"
      ],
      weatherAlerts: []
    },
    transportationGuide: {
      primaryMode: "Public Transport & Walking",
      options: [
        {
          type: "IC Card (Suica/Pasmo)",
          description: "Reloadable card for trains, buses, and convenience stores - essential for seamless travel",
          cost: "$5 deposit + balance"
        },
        {
          type: "Bicycle rental",
          description: "Perfect for exploring flat districts like central Kyoto - many shops offer daily rentals",
          cost: "$8-12 per day"
        },
        {
          type: "Taxi",
          description: "Convenient for late returns when trains stop running around midnight",
          cost: "$8-15 for short trips"
        }
      ],
      estimatedTravelTime: "75-90 minutes from Kansai International Airport to central Kyoto"
    },
    travelEtiquette: {
      dressCode: "Modest clothing for temples (shoulders and knees covered)",
      greetings: "A slight bow is appreciated; handshakes are becoming more common in business settings",
      tipping: "Not customary in Japan - excellent service is expected as standard",
      photography: "Always ask permission before photographing people, especially geisha or maiko",
      dining: "It's polite to say 'itadakimasu' before meals and 'gochisousama' after finishing"
    },
    emergencyContacts: {
      localEmergency: "110 (police) or 119 (fire/ambulance)",
      police: "110",
      hospital: "Kyoto University Hospital: 075-751-3111",
      embassy: "US Embassy Tokyo: 03-3224-5000",
      touristHelpline: "Japan National Tourism Organization: 03-3201-3331"
    },
    travelTips: [
      "Get a Japan Rail Pass if planning multiple long-distance train trips",
      "Convenience stores (7-Eleven, FamilyMart) have excellent ATMs that accept foreign cards",
      "Many temples offer free English-guided tours on specific days - check schedules in advance",
      "Purchase a prepaid IC card immediately upon arrival for easiest transportation"
    ],
    aiRatings: {
      adventureScore: 4,
      culturalScore: 9,
      foodScore: 8,
      relaxationScore: 7,
      walkingDifficulty: "moderate",
      crowdLevel: "medium-high in peak seasons",
      photographyScore: 9,
      kidFriendlyRating: 6,
      seniorFriendlyRating: 7,
      rainRisk: "low",
      safetyScore: 9,
      carbonFootprintEstimate: "low-medium"
    }
  },

  // Paris trip - romantic and culinary focused
  paris: {
    destination: "Paris, France",
    days: 3,
    summary: "Fall in love with the City of Light through its world-class cuisine, iconic landmarks, and charming neighborhood cafes. This itinerary focuses on authentic experiences beyond the typical tourist trail.",
    dailyItinerary: [
      {
        day: 1,
        date: "2026-08-20",
        activities: [
          {
            time: "9:00 AM",
            activity: "Marché Bastille",
            description: "Start your day at one of Paris' best open-air markets. Sample fresh pastries, artisanal cheeses, and seasonal fruits while mingling with locals.",
            location: "Boulevard Richard Lenoir",
            duration: "2 hours",
            estimatedCost: 10,
            transport: "Metro Line 5 to Bréguet-Sabin",
            priority: "high"
          },
          {
            time: "12:00 PM",
            activity: "Picnic at Place des Vosges",
            description: "Gather your market finds and enjoy lunch in Paris' oldest planned square, surrounded by elegant red-brick arcades.",
            location: "Le Marais",
            duration: "1.5 hours",
            estimatedCost: 0,
            transport: "Walk",
            priority: "high"
          },
          {
            time: "3:00 PM",
            activity: "Musée Picasso",
            description: "Explore an exceptional collection of Picasso's works in a beautiful 17th-century mansion - often less crowded than the Louvre or Orsay.",
            location: "Marais district",
            duration: "2 hours",
            estimatedCost: 14,
            transport: "Walk or metro",
            priority: "medium"
          }
        ]
      },
      {
        day: 2,
        date: "2026-08-21",
        activities: [
          {
            time: "8:00 AM",
            activity: "Montmartre Sunrise",
            description: "Beat the crowds and watch the city wake up from the steps of Sacré-Cœur. The morning light over Paris is truly magical.",
            location: "Montmartre",
            duration: "2 hours",
            estimatedCost: 0,
            transport: "Metro Line 2 to Anvers",
            priority: "high"
          },
          {
            time: "10:30 AM",
            activity: "Atelier Workshop",
            description: "Participate in a hands-on French pastry making class - learn to create perfect croissants or macarons from a master boulanger.",
            location: "Various locations in Montmartre",
            duration: "3 hours",
            estimatedCost: 85,
            transport: "Walk or metro",
            priority: "medium"
          },
          {
            time: "3:00 PM",
            activity: "Visit Local Vineyards",
            description: "Yes, there are vineyards in Paris! Discover Clos Montmartre, a working vineyard producing limited quantities of local wine.",
            location: "Montmartre",
            duration: "1 hour",
            estimatedCost: 10,
            transport: "Walk",
            priority: "low"
          }
        ]
      }
    ],
    budgetBreakdown: {
      totalEstimated: 720,
      currency: "EUR",
      breakdown: {
        accommodation: 300,
        food: 180,
        transportation: 50,
        activities: 90,
        shopping: 80,
        emergency: 20
      }
    },
    packingChecklist: [
      { item: "Comfortable walking shoes (cobblestones!)", category: "footwear", essential: true, packed: false },
      { item: "Small day bag for market purchases", category: "accessories", essential: true, packed: false },
      { item: "French phrasebook or translation app", category: "materials", essential: true, packed: false },
      { item: "Reusable water bottle", category: "sustainability", essential: true, packed: false },
      { item: "Light scarf for chapel visits", category: "clothing", essential: false, packed: false }
    ],
    foodRecommendations: {
      mustTry: ["Fresh croissant from boulangerie", "Escargots de Bourgogne", "Coq au vin", "Crème brûlée", "Assorted cheeses from affineur"],
      streetFood: ["Crêpes from street vendors", "Falafel in Le Marais", "Jambon-beurre sandwich"],
      vegetarianOptions: ["Ratatouille", "French onion soup (verify broth)", "Goat cheese salad", "Wild mushroom tart"],
      desserts: ["Tarte Tatin", "Éclair", "Mille-feuille", "Macarons from Ladurée or Pierre Hermé"],
      localRestaurants: ["Le Comptoir du Relais (Saint-Germain)", "L'As du Fallafel (Marais)", "Septime (modern French)", "Breizh Café (buckwheat crepes)"]
    },
    hiddenGems: [
      {
        name: "Promenade Plantée",
        description: "An elevated linear park built on a former railway line - inspiration for New York's High Line, but less touristy.",
        location: "12th arrondissement",
        category: "Parks"
      },
      {
        name: "Marché aux Puces de Saint-Ouen",
        description: "One of the world's largest flea markets - treasure hunt for vintage furniture, clothing, and curiosities.",
        location: "Northern Paris",
        category: "Shopping"
      }
    ],
    safetyTips: [
      {
        tip: "Beware of pickpockets in crowded metro stations and tourist areas",
        category: "Safety"
      },
      {
        tip: "Validate your metro ticket - inspections are frequent and fines are steep",
        category: "Transportation"
      },
      {
        tip: "Some small cafes only accept cash - always keep some euros on hand",
        category: "Money"
      }
    ],
    weatherInfo: {
      expectedTemperature: "64°F - 75°F (18°C - 24°C)",
      rainProbability: "25%",
      humidity: "70%",
      packingAdvice: [
        "Always carry a compact umbrella - Parisian showers are frequent but brief",
        "Comfortable walking shoes are essential for cobblestone streets",
        "A light sweater or cardigan for air-conditioned museums and cafes"
      ],
      weatherAlerts: []
    },
    transportationGuide: {
      primaryMode: "Metro & Walking",
      options: [
        {
          type: "Navigo Week Pass",
          description: "Unlimited metro, bus, and RER travel within Paris - great value for frequent travelers",
          cost: "€30 per week (Monday-Sunday)"
        },
        {
          type: "Velib' Bike Share",
          description: "Paris' public bike system - perfect for short trips along the Seine or through parks",
          cost: "$1 for first 30 minutes, then incremental"
        },
        {
          type: "Batobus (River Shuttle)",
          description: "Scenic boat service along the Seine with stops near major monuments",
          cost: "$17 for 1-day pass"
        }
      ],
      estimatedTravelTime: "35-50 minutes from Charles de Gaulle Airport to city center via RER B train"
    },
    travelEtiquette: {
      dressCode: "Smart casual for most restaurants; avoid athletic wear in upscale establishments",
      greetings: "A kiss on each cheek (la bise) is common among friends; handshakes in formal settings",
      tipping: "Service is usually included - round up or leave 5-10% for exceptional service",
      photography: "Generally acceptable in public spaces, but avoid photographing people without consent",
      dining: "Keep hands visible on table (not in lap), and wait for everyone to be served before eating"
    },
    emergencyContacts: {
      localEmergency: "112 or 15 (medical), 17 (police), 18 (fire)",
      police: "17",
      hospital: "Hôpital Pitié-Salpêtrière: 01 42 16 00 00",
      embassy: "US Embassy Paris: 01 43 12 22 22",
      touristHelpline: "Paris Info: 08 92 68 30 00 (€0.35/min)"
    },
    travelTips: [
      "Carry a reusable shopping bag - many stores charge for plastic bags",
      "Museums are often free on the first Sunday of each month",
      "Learn basic French greetings - even attempting the language is greatly appreciated",
      "Reserve popular restaurants weeks in advance, especially for weekend dining"
    ],
    aiRatings: {
      romanceScore: 9,
      foodScore: 10,
      artScore: 9,
      walkability: "excellent",
      crowdLevel: "high in tourist areas",
      photographyScore: 8,
      kidFriendlyRating: 5,
      seniorFriendlyRating: 6,
      rainRisk: "medium",
      safetyScore: 7,
      carbonFootprintEstimate: "low"
    }
  },

  // Default fallback for any other destination
  default: {
    destination: "Barcelona, Spain",
    days: 5,
    summary: "Experience the vibrant energy of Barcelona where Gothic architecture meets modernist masterpieces, all paired with incredible Mediterranean cuisine and beachside relaxation.",
    dailyItinerary: [
      {
        day: 1,
        date: "2026-08-18",
        activities: [
          {
            time: "9:30 AM",
            activity: "Gothic Quarter Walking Tour",
            description: "Lose yourself in the labyrinthine medieval streets where every corner reveals hidden plazas, ancient Roman walls, and charming boutiques.",
            location: "Barri Gòtic",
            duration: "3 hours",
            estimatedCost: 0,
            transport: "Walking or metro",
            priority: "high"
          },
          {
            time: "1:00 PM",
            activity: "La Boqueria Market Lunch",
            description: "Barcelona's most famous market offers an overwhelming variety of fresh fruits, vegetables, seafood, and local delicacies.",
            location: "La Rambla",
            duration: "1.5 hours",
            estimatedCost: 12,
            transport: "Walk",
            priority: "high"
          },
          {
            time: "4:00 PM",
            activity: "Picasso Museum",
            description: "Explore the formative years of the legendary artist in this lovely medieval palace housing over 4,000 works.",
            location: "El Born",
            duration: "2 hours",
            estimatedCost: 13,
            transport: "Walk or metro",
            priority: "medium"
          }
        ]
      },
      {
        day: 2,
        date: "2026-08-19",
        activities: [
          {
            time: "10:00 AM",
            activity: "Sagrada Família",
            description: "Gaudí's unfinished masterpiece - a breathtaking fusion of Gothic and Art Nouveau styles that's been under construction since 1882.",
            location: "Eixample district",
            duration: "2.5 hours",
            estimatedCost: 26,
            transport: "Metro L5 or L2",
            priority: "high"
          },
          {
            time: "2:00 PM",
            activity: "Park Güell Visit",
            description: "Wander through Gaudí's whimsical garden complex with mosaic-covered terraces offering panoramic city views.",
            location: "Gràcia district",
            duration: "2 hours",
            estimatedCost: 10,
            transport: "Bus or metro",
            priority: "high"
          }
        ]
      }
    ],
    budgetBreakdown: {
      totalEstimated: 680,
      currency: "EUR",
      breakdown: {
        accommodation: 290,
        food: 150,
        transportation: 40,
        activities: 80,
        shopping: 80,
        emergency: 40
      }
    },
    packingChecklist: [
      { item: "Comfortable walking shoes", category: "footwear", essential: true, packed: false },
      { item: "Beachwear and towel", category: "clothing", essential: false, packed: false },
      { item: "Sunscreen and hat", category: "health", essential: true, packed: false },
      { item: "Reusable water bottle", category: "sustainability", essential: true, packed: false },
      { item: "Spanish phrasebook or app", category: "materials", essential: true, packed: false }
    ],
    foodRecommendations: {
      mustTry: ["Paella (seafood or mixed)", "Tapas variety (patatas bravas, gambas al ajillo, jamón)", "Crema catalana", "Fresh seafood platters"],
      streetFood: ["Bocadillos (Spanish sandwiches)", "Churros con chocolate", "Empanadas"],
      vegetarianOptions: ["Gazpacho", "Pisto manchego", "Escalivada (roasted vegetables)", "Padron peppers"],
      desserts: ["Flan", "Tarta de Santiago (almond cake)", "Crema catalana", "Churros"],
      localRestaurants: ["Tickets Bar (molecular tapas)", "Casa Mono (traditional)", "El Xampanyet (cava and tapas)", "Can Culleretes (oldest restaurant in Barcelona)"]
    },
    hiddenGems: [
      {
        name: "Bunkers del Carmel",
        description: "Former anti-aircraft battery turned panoramic viewpoint offering 360-degree views of Barcelona - perfect for sunset.",
        location: "Carmel district",
        category: "Views"
      },
      {
        name: "Hospital de Sant Pau",
        description: "A stunning Modernist complex designed by Lluís Domènech i Montaner, often overlooked by tourists rushing to Sagrada Família.",
        location: "Eixample district",
        category: "Architecture"
      }
    ],
    safetyTips: [
      {
        tip: "Watch for pickpockets, especially on La Rambla and in crowded metro stations",
        category: "Safety"
      },
      {
        tip: "Be cautious of unofficial 'tourist guides' offering unsolicited help",
        category: "Scams"
      },
      {
        tip: "Some beaches have strong currents - always check warning flags before swimming",
        category: "Beach Safety"
      }
    ],
    weatherInfo: {
      expectedTemperature: "73°F - 82°F (23°C - 28°C)",
      rainProbability: "10%",
      humidity: "65%",
      packingAdvice: [
        "Pack light, breathable clothing for warm Mediterranean days",
        "Bring swimwear for beach days - Barcelona has several excellent urban beaches",
        "A light jacket or sweater for cooler evenings"
      ],
      weatherAlerts: []
    },
    transportationGuide: {
      primaryMode: "Metro & Walking",
      options: [
        {
          type: "T-Casual Ticket",
          description: "10-ride metro/bus transfer ticket - excellent value for visitors",
          cost: "€11.35 for 10 rides"
        },
        {
          type: "Bicing Bike Share",
          description: "Barcelona's public bike system - numerous stations throughout the city",
          cost: "€0-2 per 30 minutes depending on duration"
        },
        {
          type: "Walking",
          description: "Many attractions are walkable in the central districts - great way to discover hidden gems",
          cost: "Free"
        }
      ],
      estimatedTravelTime: "20-35 minutes from El Prat Airport to city center via Aerobus or train"
    },
    travelEtiquette: {
      dressCode: "Casual is fine for most places, but cover shoulders and knees when visiting churches",
      greetings: "Two kisses on cheeks (starting with left) is common among friends; handshakes in formal settings",
      tipping: "Not expected but appreciated - rounding up or leaving 5-10% for good service",
      photography: "Generally acceptable in public spaces, but some museums restrict flash photography",
      dining: "Spaniards eat late - lunch typically 2-4pm, dinner 9-11pm or later"
    },
    emergencyContacts: {
      localEmergency: "112",
      police: "091",
      hospital: "Hospital Clínic de Barcelona: 93 227 50 00",
      embassy: "US Embassy Madrid: 91 587 22 00",
      touristHelpline: "Barcelona Tourism: 93 285 38 34"
    },
    travelTips: [
      "Get a T-Casual ticket for best value on public transport",
      "Many museums offer free entry on Sunday afternoons - check specific schedules",
      "Beach bars (chiringuitos) close earlier than inland bars - plan evening activities accordingly",
      "Learn basic Catalan greetings in addition to Spanish - locals appreciate the effort"
    ],
    aiRatings: {
      beachScore: 8,
      architectureScore: 9,
      foodScore: 9,
      nightlife: 8,
      walkability: "excellent",
      crowdLevel: "high in tourist areas",
      photographyScore: 9,
      kidFriendlyRating: 7,
      seniorFriendlyRating: 6,
      rainRisk: "low",
      safetyScore: 7,
      carbonFootprintEstimate: "low-medium"
    }
  }
};

// Helper function to get mock data based on destination keyword
function getMockDataForPrompt(prompt) {
  const lowerPrompt = prompt.toLowerCase();

  if (lowerPrompt.includes('japan') || lowerPrompt.includes('kyoto') ||
      lowerPrompt.includes('tokyo') || lowerPrompt.includes('osaka')) {
    return mockData.japan;
  }

  if (lowerPrompt.includes('paris') || lowerPrompt.includes('france') ||
      lowerPrompt.includes('eiffel') || lowerPrompt.includes('louvre')) {
    return mockData.paris;
  }

  // Default to Barcelona for anything else
  return mockData.default;
}

// Helper function to generate a refinement response
function generateRefinementResponse(originalData, refinementType) {
  // Create a deep copy to avoid mutating original
  const refinedData = JSON.parse(JSON.stringify(originalData));

  // Apply refinement based on type
  switch (refinementType) {
    case 'reduce_budget':
      // Reduce costs by 15-25% across the board
      refinedData.budgetBreakdown.totalEstimated =
        Math.round(refinedData.budgetBreakdown.totalEstimated * 0.8);

      // Adjust specific categories
      refinedData.budgetBreakdown.breakdown.accommodation =
        Math.round(refinedData.budgetBreakdown.breakdown.accommodation * 0.75);
      refinedData.budgetBreakdown.breakdown.food =
        Math.round(refinedData.budgetBreakdown.breakdown.food * 0.85);
      refinedData.budgetBreakdown.breakdown.activities =
        Math.round(refinedData.budgetBreakdown.breakdown.activities * 0.7);

      // Update activity costs proportionally
      refinedData.dailyItinerary.forEach(day => {
        day.activities.forEach(activity => {
          activity.estimatedCost = Math.max(0, Math.round(activity.estimatedCost * 0.75));
        });
      });

      // Add a note about budget-conscious choices
      refinedData.summary += " This budget-conscious version focuses on free attractions, local eateries, and efficient transportation.";
      break;

    case 'add_nightlife':
      // Enhance evening activities and budget
      refinedData.budgetBreakdown.totalEstimated =
        Math.round(refinedData.budgetBreakdown.totalEstimated * 1.2);

      refinedData.budgetBreakdown.breakdown.activities =
        Math.round(refinedData.budgetBreakdown.breakdown.activities * 1.4);
      refinedData.budgetBreakdown.breakdown.food =
        Math.round(refinedData.budgetBreakdown.breakdown.food * 1.1);

      // Add evening activities to each day
      refinedData.dailyItinerary.forEach(day => {
        day.activities.push({
          time: "8:30 PM",
          activity: "Local Evening Experience",
          description: "Discover the city's authentic nightlife where locals gather - from hidden wine bars to live music venues.",
          location: "City Center",
          duration: "3 hours",
          estimatedCost: 25,
          transport: "Walk or short taxi ride",
          priority: "medium"
        });
      });

      refinedData.summary += " This enhanced version includes curated evening experiences to showcase the city's vibrant after-dark scene.";
      break;

    case 'add_adventure':
      // Add active outdoor pursuits
      refinedData.budgetBreakdown.totalEstimated =
        Math.round(refinedData.budgetBreakdown.totalEstimated * 1.15);

      refinedData.budgetBreakdown.breakdown.activities =
        Math.round(refinedData.budgetBreakdown.breakdown.activities * 1.3);

      // Replace one activity per day with adventure option
      refinedData.dailyItinerary.forEach((day, index) => {
        // Find a suitable activity to replace (prefer sightseeing)
        const sightseeingIndex = day.activities.findIndex(act =>
          ['Museum', 'Temple', 'Palace', 'Cathedral', 'Market'].some(keyword =>
            act.activity.toLowerCase().includes(keyword.toLowerCase())));

        if (sightseeingIndex !== -1) {
          day.activities[sightseeingIndex] = {
            time: day.activities[sightseeingIndex].time,
            activity: "Guided Adventure Tour",
            description: "Explore the surrounding natural beauty with expert guides - hiking, kayaking, or cycling through scenic landscapes.",
            location: "Outside City Center",
            duration: "3 hours",
            estimatedCost: 40,
            transport: "Organized tour transport",
            priority: "high"
          };
        }
      });

      refinedData.summary += " This adventure-focused version includes guided outdoor activities to experience the region's natural beauty.";
      break;

    case 'add_shopping':
      // Enhance shopping opportunities
      refinedData.budgetBreakdown.totalEstimated =
        Math.round(refinedData.budgetBreakdown.totalEstimated * 1.2);

      refinedData.budgetBreakdown.breakdown.shopping =
        Math.round(refinedData.budgetBreakdown.breakdown.shopping * 1.5);

      // Add shopping suggestions
      refinedData.shoppingRecommendations = {
        districts: ["Local artisan markets", "Designer boutiques", "Vintage shops", "Department stores"],
        specialties: ["Handcrafted ceramics", "Local textiles", "Regional specialties", "Gourmet food items"],
        tips: ["Visit markets early for best selection", "Ask about tax refund options for tourist purchases", "Compare prices in different neighborhoods"]
      };

      refinedData.summary += " This shopping-enhanced version highlights the best districts and items for memorable souvenirs.";
      break;

    default:
      // For unknown refinements, return original with minor adjustment
      refinedData.budgetBreakdown.totalEstimated =
        Math.round(refinedData.budgetBreakdown.totalEstimated * 1.05);
      break;
  }

  return refinedData;
}

// Groq Instance
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Generate trip endpoint
app.post('/api/generate-trip', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({
      error: 'Invalid prompt: please provide a non-empty string'
    });
  }

  try {
    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an expert travel planner. Return ONLY valid JSON matching the exact schema requested, with no markdown formatting or extra text. Generate a detailed, realistic travel itinerary based on the user's prompt."
        },
        {
          role: "user",
          content: `Create a trip itinerary for: ${prompt}.
          
          Return ONLY a JSON object with this exact structure:
          {
            "destination": "City, Country",
            "days": number,
            "summary": "String",
            "dailyItinerary": [
              {
                "day": number,
                "date": "YYYY-MM-DD",
                "activities": [
                  {
                    "time": "String",
                    "activity": "String",
                    "description": "String",
                    "location": "String",
                    "duration": "String",
                    "estimatedCost": number,
                    "transport": "String",
                    "priority": "high|medium|low"
                  }
                ]
              }
            ],
            "budgetBreakdown": {
              "totalEstimated": number,
              "currency": "USD",
              "breakdown": {
                "accommodation": number,
                "food": number,
                "transportation": number,
                "activities": number,
                "shopping": number,
                "emergency": number
              }
            },
            "packingChecklist": [ { "item": "String", "category": "String", "essential": boolean, "packed": false } ],
            "foodRecommendations": {
              "mustTry": ["String"],
              "streetFood": ["String"],
              "vegetarianOptions": ["String"],
              "desserts": ["String"],
              "localRestaurants": ["String"]
            },
            "hiddenGems": [ { "name": "String", "description": "String", "location": "String", "category": "String" } ],
            "safetyTips": [ { "tip": "String", "category": "String" } ],
            "weatherInfo": {
              "expectedTemperature": "String",
              "rainProbability": "String",
              "humidity": "String",
              "packingAdvice": ["String"],
              "weatherAlerts": ["String"]
            },
            "transportationGuide": {
              "primaryMode": "String",
              "options": [ { "type": "String", "description": "String", "cost": "String" } ],
              "estimatedTravelTime": "String"
            },
            "travelEtiquette": {
              "dressCode": "String",
              "greetings": "String",
              "tipping": "String",
              "photography": "String",
              "dining": "String"
            },
            "emergencyContacts": {
              "localEmergency": "String",
              "police": "String",
              "hospital": "String",
              "embassy": "String",
              "touristHelpline": "String"
            },
            "travelTips": ["String"],
            "aiRatings": {
              "adventureScore": number,
              "culturalScore": number,
              "foodScore": number,
              "relaxationScore": number,
              "walkingDifficulty": "String",
              "crowdLevel": "String",
              "photographyScore": number,
              "kidFriendlyRating": number,
              "seniorFriendlyRating": number,
              "rainRisk": "String",
              "safetyScore": number,
              "carbonFootprintEstimate": "String"
            }
          }`
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      response_format: { type: "json_object" }
    });

    const tripData = JSON.parse(response.choices[0]?.message?.content || "{}");
    res.json(tripData);
  } catch (error) {
    console.error('Error generating trip:', error);
    res.status(500).json({ error: 'Failed to generate trip itinerary' });
  }
});

// Refine trip endpoint
app.post('/api/refine-trip', (req, res) => {
  const { tripData, refinement } = req.body;

  if (!tripData || typeof tripData !== 'object') {
    return res.status(400).json({
      error: 'Invalid trip data: please provide valid trip object'
    });
  }

  if (!refinement || typeof refinement !== 'string') {
    return res.status(400).json({
      error: 'Invalid refinement: please provide a string specifying the refinement type'
    });
  }

  // Simulate processing delay
  setTimeout(() => {
    try {
      const refinedData = generateRefinementResponse(tripData, refinement.toLowerCase().trim());
      res.json(refinedData);
    } catch (error) {
      console.error('Error refining trip:', error);
      res.status(500).json({ error: 'Failed to refine trip itinerary' });
    }
  }, 600 + Math.random() * 300); // Variable delay 600-900ms
});

// Search places endpoint
app.post('/api/search-places', (req, res) => {
  const { query, destination } = req.body;

  if (!query || typeof query !== 'string' || !destination || typeof destination !== 'string') {
    return res.status(400).json({
      error: 'Invalid parameters: please provide both query and destination strings'
    });
  }

  // Simulate processing delay
  setTimeout(() => {
    try {
      // Generate location-specific mock results
      const results = generatePlaceResults(query, destination);
      res.json({
        query,
        destination,
        results,
        totalResults: results.length,
        searchTip: "Try more specific queries for better results (e.g., 'Gothic quarter tapas bar' instead of just 'tapas')"
      });
    } catch (error) {
      console.error('Error searching places:', error);
      res.status(500).json({ error: 'Failed to search for places' });
    }
  }, 500 + Math.random() * 400); // Variable delay 500-900ms
});

// Chat endpoint
app.post('/api/chat', (req, res) => {
  const { message, context } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({
      error: 'Invalid message: please provide a non-empty string'
    });
  }

  // Simulate processing delay
  setTimeout(() => {
    try {
      const response = generateChatResponse(message, context || {});
      res.json(response);
    } catch (error) {
      console.error('Error in chat:', error);
      res.status(500).json({ error: 'Failed to generate chat response' });
    }
  }, 700 + Math.random() * 500); // Variable delay 700-1200ms
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'TripCraft AI Backend is running',
    timestamp: new Date().toISOString()
  });
});

// Helper functions (would be in separate files in real app)
function generatePlaceResults(query, destination) {
  // Simplified mock implementation - in real app this would call actual places API
  const baseResults = [
    {
      id: 1,
      name: `Popular ${query} Spot`,
      description: `A well-known location for ${query} that attracts both tourists and locals.`,
      rating: 4.2 + Math.random() * 0.8,
      reviewCount: 50 + Math.floor(Math.random() * 200),
      priceLevel: 1 + Math.floor(Math.random() * 3),
      types: ["point_of_interest", "establishment"],
      address: `${getRandomStreet()}, ${destination}`,
      openingHours: {
        openNow: Math.random() > 0.3,
        periods: [{
          open: { day: 1, time: "0900" },
          close: { day: 1, time: "1800" }
        }]
      },
      photos: [
        `https://example.com/photos/${destination.toLowerCase().replace(/\s+/g, '-')}-${Math.floor(Math.random() * 5)+1}.jpg`
      ],
      location: {
        lat: 40.7128 + (Math.random() - 0.5) * 0.1,
        lng: -74.0060 + (Math.random() - 0.5) * 0.1
      }
    }
  ];

  // Add 1-2 more results with variation
  const additionalResults = Math.floor(Math.random() * 2) + 1;
  for (let i = 0; i < additionalResults; i++) {
    baseResults.push({
      id: baseResults.length + i + 1,
      name: `${getRandomAdjective()} ${query}`,
      description: `A ${getRandomAdjective()} spot known for its ${getRandomFeature()}.`,
      rating: 3.5 + Math.random() * 1.5,
      reviewCount: 20 + Math.floor(Math.random() * 150),
      priceLevel: Math.floor(Math.random() * 4),
      types: ["point_of_interest"],
      address: `${getRandomStreet()}, ${destination}`,
      openingHours: {
        openNow: Math.random() > 0.4,
        periods: [{
          open: { day: 1, time: `${Math.floor(Math.random() * 12) + 8}00` },
          close: { day: 1, time: `${Math.floor(Math.random() * 4) + 17}00` }
        }]
      },
      photos: [
        `https://example.com/photos/${destination.toLowerCase().replace(/\s+/g, '-')}-${Math.floor(Math.random() * 5)+6}.jpg`
      ],
      location: {
        lat: 40.7128 + (Math.random() - 0.5) * 0.15,
        lng: -74.0060 + (Math.random() - 0.5) * 0.15
      }
    });
  }

  return baseResults;
}

function generateChatResponse(message, context) {
  const lowerMsg = message.toLowerCase();

  // Context-aware responses
  if (context.tripData) {
    const destination = context.tripData.destination || 'your destination';

    if (lowerMsg.includes('restaurant') || lowerMsg.includes('food') || lowerMsg.includes('eat')) {
      return {
        response: `For dining in ${destination}, I'd recommend trying the local specialties. The area has some wonderful family-run establishments that aren't always in the guidebooks. Would you like me to suggest specific restaurants based on your dietary preferences?`,
        timestamp: new Date().toISOString(),
        conversationId: `chat_${Date.now()}`,
        suggestions: [
          "What are the must-try local dishes?",
          "Are there any good vegetarian options?",
          "Where can I find the best street food?",
          "Recommend a romantic dinner spot"
        ]
      };
    }

    if (lowerMsg.includes('budget') || lowerMsg.includes('cost') || lowerMsg.includes('expensive')) {
      return {
        response: `Let's talk about making the most of your budget in ${destination}. There are often wonderful free experiences and local gems that offer great value without breaking the bank.`,
        timestamp: new Date().toISOString(),
        conversationId: `chat_${Date.now()}`,
        suggestions: [
          "What free attractions should I prioritize?",
          "How can I save on transportation?",
          "Are there any discount passes available?",
          "Where do locals eat for authentic, affordable meals?"
        ]
      };
    }

    if (lowerMsg.includes('weather') || lowerMsg.includes('pack') || lowerMsg.includes('wear')) {
      return {
        response: `The weather in ${destination} can vary, so packing smart is key. I'd recommend layers and comfortable walking shoes as essentials for most destinations.`,
        timestamp: new Date().toISOString(),
        conversationId: `chat_${Date.now()}`,
        suggestions: [
          "What should I pack for the expected weather?",
          "Are there any specific clothing requirements for religious sites?",
          "What electronics adapters do I need?",
          "Should I bring any specific medications?"
        ]
      };
    }
  }

  // Generic helpful responses
  const responses = [
    `That sounds like an exciting trip! To help you plan effectively, could you share more about your travel dates, group size, and what aspects of the destination interest you most?`,
    `I'd love to help you craft the perfect itinerary. What's most important to you on this trip - relaxation, adventure, culture, food, or a mix of everything?`,
    `Travel planning can feel overwhelming, but breaking it down into pieces makes it manageable. Let's start with the basics: when are you thinking of going and how long will you be staying?`,
    `Every traveler has different priorities - some want to see all the famous sights, others prefer to wander and discover hidden gems. What's your travel style?`
  ];

  const response = responses[Math.floor(Math.random() * responses.length)];

  return {
    response,
    timestamp: new Date().toISOString(),
    conversationId: `chat_${Date.now()}`,
    suggestions: [
      "Tell me about your ideal trip",
      "What's your budget range?",
      "Are you traveling solo, with family, or friends?",
      "What time of year are you considering?"
    ]
  };
}

function getRandomAdjective() {
  const adjectives = ["charming", "historic", "hidden", "local", "authentic", "quaint", "scenic", "peaceful", "vibrant", "quaint"];
  return adjectives[Math.floor(Math.random() * adjectives.length)];
}

function getRandomFeature() {
  const features = ["architecture", "views", "history", "food", "art", "gardens", "markets", "waterfront"];
  return features[Math.floor(Math.random() * features.length)];
}

function getRandomStreet() {
  const streets = ["Main Street", "Oak Avenue", "Park Boulevard", "River Road", "Hillside Drive", "Lake View Lane", "Sunset Terrace"];
  return streets[Math.floor(Math.random() * streets.length)];
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
