# TripCraft AI - How to Run the Project

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Installation

### 1. Clone the repository (if you haven't already)
```bash
git clone <repository-url>
cd tripcraft-ai
```

### 2. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd ../frontend
npm install
```

## Running the Application

### Option 1: Development Mode (Recommended for Development)
You need to run both servers simultaneously.

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
```
The backend server will start on `http://localhost:5001`

**Terminal 2 - Frontend Development Server:**
```bash
cd frontend
npm run dev
```
The frontend application will be available at `http://localhost:5173` (or another port if 5173 is in use - check the terminal output for the exact URL)

### Option 2: Production Build
To create a production build of the frontend:

```bash
cd frontend
npm run build
```
This will create a `dist` folder with the optimized production build.

To serve the production build, you would need to configure the backend to serve static files or use a separate static file server.

## Environment Configuration
The project uses environment variables for configuration:

### Backend (.env file in backend directory)
```
PORT=5001
```

### Frontend (Vite configuration)
The frontend automatically proxies API requests to `http://localhost:5001` during development.
For production, you would need to configure the base URL in the API service files.

## Testing the API Endpoints
Once both servers are running, you can test the API endpoints:

### Health Check
```bash
curl http://localhost:5001/api/health
```

### Generate a Trip
```bash
curl -X POST http://localhost:5001/api/generate-trip \
  -H "Content-Type: application/json" \
  -d '{"prompt":"romantic weekend in Paris"}'
```

### Search for Places
```bash
curl -X POST http://localhost:5001/api/search-places \
  -H "Content-Type: application/json" \
  -d '{"query":"Eiffel Tower","destination":"Paris, France"}'
```

### Chat with AI Travel Assistant
```bash
curl -X POST http://localhost:5001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What\'s the best time to visit Paris?"}'
```

## Troubleshooting
- If you encounter port conflicts, the servers will automatically try alternative ports (check terminal output)
- Make sure both backend and frontend servers are running for full functionality
- Check the browser console for any frontend errors
- Check the terminal outputs for server-side errors

## Project Structure
```
tripcraft-ai/
├── backend/              # Node.js/Express server
│   ├── server.js         # Main API server
│   ├── package.json
│   └── .env              # Environment variables (create this)
├
├── frontend/             # React/Vite application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API service layer
│   │   ├── types/        # TypeScript type definitions
│   │   └── App.tsx       # Main application component
│   ├── package.json
│   └── vite.config.js
└
```