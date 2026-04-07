const Notification = require('../models/Notification');
const Habit = require('../models/Habit');

const checkAlerts = async (userId, foodLog) => {
  const logTime = new Date(foodLog.loggedAt);
  const hour = logTime.getHours();
  const habit = await Habit.findOne({ userId });

  let message = null;
  let type = null;

  // Pattern 1: Late night eating alert
  if ((hour >= 22 || hour < 4) && foodLog.foodType === 'junk') {
    message = "Eating junk food late at night disrupts digestion. Try swapping it with a lighter option or drinking water first.";
    type = 'alert';
  }

  // Pattern 2: High junk streak
  if (habit && habit.junkFoodStreak >= 3) {
    message = "You've been relying heavily on junk food lately! Your body needs nutrients. Swap your next meal with something wholesome.";
    type = 'suggestion';
  }

  // Pattern 3: Praise healthy streak
  if (habit && habit.healthyStreak === 5) {
    message = "Amazing work! 5 healthy meals in a row. You're building a fantastic habit. Keep it up!";
    type = 'praise';
  }

  // Pattern 4: Timing-based habit loop (Afternoon slump)
  if (foodLog.foodType === 'junk' && hour >= 14 && hour <= 16) {
    message = "Afternoon cravings hitting? Instead of chips or sweets, try eating nuts or a piece of fruit! It provides better energy.";
    type = 'suggestion';
  }

  // Push notification into database if a pattern matched
  if (message) {
    await Notification.create({ userId, type, message });
  }
};

module.exports = { checkAlerts };
