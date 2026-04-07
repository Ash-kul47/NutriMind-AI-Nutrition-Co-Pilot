const HealthScore = require('../models/HealthScore');
const healthScoreService = require('../services/healthScoreService');

// @desc Get current/latest health score
const getLatestScore = async (req, res, next) => {
  try {
    const score = await HealthScore.findOne({ userId: req.user._id }).sort({ recordedDate: -1 });
    if (!score) {
      return res.json({ message: 'No health score available yet. Log food to generate one!' });
    }
    res.json(score);
  } catch (error) { next(error); }
};

// @desc Get historical view of health scores
const getScoreHistory = async (req, res, next) => {
  try {
    const history = await HealthScore.find({ userId: req.user._id }).sort({ recordedDate: -1 });
    res.json(history);
  } catch (error) { next(error); }
};

// @desc Manually trigger score recalculation (optional)
const generateManualScore = async (req, res, next) => {
  try {
    const newScore = await healthScoreService.recalculateScore(req.user._id);
    res.json(newScore);
  } catch (error) { next(error); }
};

module.exports = { getLatestScore, getScoreHistory, generateManualScore };
