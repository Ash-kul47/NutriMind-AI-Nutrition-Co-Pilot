const mongoose = require('mongoose');

const HealthScoreSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  score: { type: Number, required: true, min: 0, max: 100 },
  breakdown: {
    diet: { type: Number, default: 0 },
    consistency: { type: Number, default: 0 },
    junkPenalty: { type: Number, default: 0 }
  },
  recordedDate: { type: Date, default: Date.now, index: true }
});

module.exports = mongoose.model('HealthScore', HealthScoreSchema);
