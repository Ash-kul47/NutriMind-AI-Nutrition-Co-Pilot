require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');

// Route imports
const authRoutes = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');
const healthRoutes = require('./routes/healthRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Serve static frontend files from /client
app.use(express.static(path.join(__dirname, '../client')));

// Main MVP Routes
app.use('/api/auth', authRoutes);
app.use('/api/food-log', foodRoutes);
app.use('/api/health-score', healthRoutes);
app.use('/api/notifications', notificationRoutes);

// Custom Error Handler Pipeline
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Initialize DB and server
connectDB().then(() => {
  app.listen(PORT, () => console.log(`✓ NutriMind Server running natively on port ${PORT}`));
});
