```javascript
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const FoodLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  foodName: { type: String, required: true },
  foodType: { type: String, enum: ['healthy', 'junk', 'neutral'], required: true },
  mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
  calories: { type: Number, required: false },
  loggedAt: { type: Date, default: Date.now, index: true }
});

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

const NotificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: ['alert', 'suggestion', 'praise'], required: true },
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false, index: true },
  createdAt: { type: Date, default: Date.now, index: true }
});
```
