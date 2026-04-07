const Habit = require('../models/Habit');
const FoodLog = require('../models/FoodLog');
const HealthScore = require('../models/HealthScore');

const recalculateScore = async (userId) => {
  const habit = await Habit.findOne({ userId });
  if (!habit) return null;

  // Max score potential is 100
  let score = 100;
  let dietScore = 0;
  let junkPenalty = 0;
  let consistencyScore = 0;

  // 1. Analyze Diet breakdown (last 20 meals for a clear short-term view)
  const recentLogs = await FoodLog.find({ userId }).sort({ loggedAt: -1 }).limit(20);
  let healthyCount = 0;
  let junkCount = 0;

  if (recentLogs.length > 0) {
    recentLogs.forEach(log => {
      if (log.foodType === 'healthy') healthyCount++;
      if (log.foodType === 'junk') junkCount++;
    });
    // diet score represents 50% of the total health score
    dietScore = (healthyCount / recentLogs.length) * 50;
  }

  // 2. Junk Food Penalties
  if (habit.junkFoodStreak > 1) {
    junkPenalty = Math.min(habit.junkFoodStreak * 5, 20); // max 20 penalty for huge streaks
  }
  if (habit.lateNightMeals > 5) {
    junkPenalty += 10;
  }

  // 3. Consistency (Ideal gap is ~4-6 hours between meals)
  // Represents 30% of the total score
  if (habit.avgMealGap >= 3 && habit.avgMealGap <= 6) {
    consistencyScore = 30; // perfect timing
  } else if (habit.avgMealGap < 3 || habit.avgMealGap > 6) {
    consistencyScore = 15; // irregular eating
  } else if (habit.avgMealGap > 8) {
    consistencyScore = 5; // highly irregular
  }

  // Final Algorithm
  // Base buffer of +20 allows room to bounce back quicker
  score = Math.max(0, dietScore + consistencyScore - junkPenalty + 20); 
  if (score > 100) score = 100;

  const newScore = await HealthScore.create({
    userId,
    score: Math.round(score),
    breakdown: { diet: Math.round(dietScore), consistency: consistencyScore, junkPenalty }
  });

  return newScore;
};

module.exports = { recalculateScore };
