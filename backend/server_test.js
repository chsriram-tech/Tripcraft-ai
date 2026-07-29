const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'TripCraft AI Backend is running!' });
});

// Generate trip endpoint
app.post('/api/generate-trip', (req, res) => {
  res.json({ 
    destination: "Test Destination", 
    days: 3, 
    summary: "Test trip" 
  });
});

// Refine trip endpoint
app.post('/api/refine-trip', (req, res) => {
  console.log("Refine trip endpoint called");
  res.json({ 
    message: "Refine endpoint working", 
    received: req.body 
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'TripCraft AI Backend is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
