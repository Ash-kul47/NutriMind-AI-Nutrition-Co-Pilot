const Habit = require('../models/Habit');

const updateHabits = async (userId, foodLog) => {
  let habit = await Habit.findOne({ userId });
  if (!habit) {
    habit = new Habit({ userId });
  }

  const logTime = new Date(foodLog.loggedAt);
  const hour = logTime.getHours();

  // Behavior 1: Late Night Eating Check (> 10 PM = 22)
  if (hour >= 22 || hour < 4) {
    habit.lateNightMeals += 1;
  }

  // Behavior 2: Streaks processing
  if (foodLog.foodType === 'junk') {
    habit.junkFoodStreak += 1;
    habit.healthyStreak = 0;
  } else if (foodLog.foodType === 'healthy') {
    habit.healthyStreak += 1;
    habit.junkFoodStreak = 0;
  }

  // Behavior 3: Average meal gap calculations
  if (habit.lastMealTime) {
    const gapMs = logTime - new Date(habit.lastMealTime);
    const gapHours = gapMs / (1000 * 60 * 60);

    // Filter out huge gaps that might indicate simply the start of a new day
    if (gapHours > 0 && gapHours < 16) {
      const validMeals = habit.totalMeals > 1 ? habit.totalMeals : 1;
      habit.avgMealGap = ((habit.avgMealGap * validMeals) + gapHours) / (validMeals + 1);
    }
  }

  habit.lastMealTime = logTime;
  habit.totalMeals += 1;
  habit.lastUpdated = new Date();

  await habit.save();
  return habit;
};

module.exports = { updateHabits };
