const mongoose = require('mongoose');

const HabitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  lateNightMeals: { type: Number, default: 0 },
  junkFoodStreak: { type: Number, default: 0 },
  healthyStreak: { type: Number, default: 0 },
  lastMealTime: { type: Date, required: false },
  avgMealGap: { type: Number, default: 0 },
  totalMeals: { type: Number, default: 0 },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Habit', HabitSchema);
