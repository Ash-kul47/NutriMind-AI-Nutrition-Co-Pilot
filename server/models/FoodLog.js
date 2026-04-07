const mongoose = require('mongoose');

const FoodLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  foodName: { type: String, required: true },
  foodType: { type: String, enum: ['healthy', 'junk', 'neutral'], required: true },
  mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
  calories: { type: Number, required: false },
  loggedAt: { type: Date, default: Date.now, index: true }
});

module.exports = mongoose.model('FoodLog', FoodLogSchema);
