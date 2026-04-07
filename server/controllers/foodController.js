const FoodLog = require('../models/FoodLog');
const habitService = require('../services/habitService');
const notificationService = require('../services/notificationService');
const healthScoreService = require('../services/healthScoreService');

// @desc Log a new meal/food
const logFood = async (req, res, next) => {
  try {
    const { foodName, foodType, mealType, calories, loggedAt } = req.body;
    const logTime = loggedAt ? new Date(loggedAt) : new Date();

    const foodLog = await FoodLog.create({
      userId: req.user._id,
      foodName,
      foodType,
      mealType,
      calories,
      loggedAt: logTime
    });

    // Process behaviors asynchronously after logging food
    await habitService.updateHabits(req.user._id, foodLog);
    await healthScoreService.recalculateScore(req.user._id);
    await notificationService.checkAlerts(req.user._id, foodLog);

    res.status(201).json(foodLog);
  } catch (error) {
    next(error);
  }
};

// @desc Get user's food history
const getFoodHistory = async (req, res, next) => {
  try {
    const logs = await FoodLog.find({ userId: req.user._id }).sort({ loggedAt: -1 });
    res.json(logs);
  } catch (error) {
    next(error);
  }
};

module.exports = { logFood, getFoodHistory };
