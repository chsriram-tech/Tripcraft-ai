# TripCraft AI

An AI-powered travel planning application that helps users create personalized itineraries using natural language prompts.

## Features

- **AI-Powered Trip Generation**: Create detailed trip itineraries from simple text descriptions
- **Smart Refinement Options**: Adjust your trip with specific preferences (budget, activities, etc.)
- **Places Search**: Discover attractions, restaurants, and points of interest
- **AI Chat Assistant**: Get travel advice and recommendations from an intelligent travel agent
- **Interactive Itinerary**: View and customize day-by-day plans
- **Budget Planning**: Automatic budget breakdown and tracking
- **Packing Lists**: Customizable checklists based on destination and activities
- **Local Recommendations**: Food, hidden gems, safety tips, and more
- **Save & Load Trips**: Persist your trips using localStorage
- **Export Options**: Save itineraries as JSON or share via text

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies for both frontend and backend:

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies  
cd ../backend
npm install
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm start
# Server will run on http://localhost:5001
```

2. Start the frontend development server:
```bash
cd frontend
npm run dev
# Application will be available at http://localhost:5173 (or similar)
```

## API Endpoints

The application communicates with a Node.js/Express backend:

- `POST /api/generate-trip` - Create a new trip itinerary from a text prompt
- `POST /api/refine-trip` - Modify an existing trip with specific preferences
- `POST /api/search-places` - Search for attractions, restaurants, etc.
- `POST /api/chat` - Conversational AI travel assistant
- `GET /api/health` - Check API health status

## Project Structure

```
tripcraft-ai/
├── backend/              # Node.js/Express server
│   ├── server.js         # Main API server
│   └── package.json
├── frontend/             # React/Vite application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API service layer
│   │   ├── types/        # TypeScript type definitions
│   │   └── App.tsx       # Main application component
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## How It Works

1. **Trip Generation**: Users enter a natural language description of their desired trip (e.g., "5-day trip to Tokyo with focus on food and culture on a moderate budget")

2. **AI Processing**: The backend processes the request using LLM techniques to generate a structured itinerary including:
   - Day-by-day activities with times, locations, and costs
   - Budget breakdown by category
   - Packing recommendations
   - Food suggestions
   - Local tips and insights

3. **Refinement**: Users can adjust specific aspects of their trip using predefined options like:
   - Reduce budget
   - Add nightlife
   - Add shopping
   - And more...

4. **Interaction**: The built-in chat assistant allows users to ask questions and get personalized travel advice

5. **Persistence**: Trips are automatically saved to localStorage and can be retrieved later

## Development Notes

### Frontend
- Built with React 18 and Vite
- Uses TypeScript for type safety
- Styled with Tailwind CSS
- State managed with React hooks (useState, useEffect)
- API communication handled through a service layer

### Backend
- Node.js with Express framework
- RESTful API design
- Mock data generation (in a production app, this would connect to actual LLM APIs)
- CORS enabled for frontend communication

## Future Enhancements

- [ ] Integration with actual LLM APIs (Gemini, GPT, etc.) for real AI generation
- [ ] User authentication and cloud synchronization
- [ ] Real-time collaboration features
- [ ] Integration with maps and booking APIs
- [ ] Offline functionality with service workers
- [ ] Dark/light theme toggle
- [ ] Mobile app versions (React Native)

## License

MIT License - feel free to use and modify this project for your own travel planning needs!

---

*Built with ❤️ for travelers everywhere*