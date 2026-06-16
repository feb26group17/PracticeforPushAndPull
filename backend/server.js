const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');

const app = express();

// ============================================
// MIDDLEWARE
// ============================================
app.use(cors());            // allow requests from React (different port)
app.use(express.json());    // parse JSON request bodies

// ============================================
// ROUTES
// ============================================
app.use('/api/auth', authRoutes);

// Simple health check route
app.get('/', (req, res) => {
  res.send('Car Rental API is running...');
});

// ============================================
// START SERVER
// ============================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
