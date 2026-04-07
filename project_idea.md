# NutriMind – AI Nutrition Co-Pilot

## 🎯 Core Objective
Design a system that:
* Predicts high-risk eating moments using user behavior
* Intervenes at the right time with actionable suggestions
* Suggests healthier alternatives instead of restricting users
* Learns from user data and adapts over time
* Reinforces good habits using feedback and gamification

## 🧠 Core Concept
The application should act as a real-time decision assistant.
**Core loop:** Predict → Intervene → Adapt → Reinforce

## 💡 Required Features
1. **Food Logging System**
    * Manual food entry form (HTML + JS)
    * Optional image upload (basic support)
    * Store food data in MongoDB

2. **Predictive Behavior Engine (Rule-Based for MVP)**
    * Detect patterns like:
        * Long gaps between meals
        * Late-night eating
        * Frequent junk food
    * Example logic:
      ```javascript
      if (time > 10pm && lastMealGap > 5hr) {
         triggerAlert("high_craving_risk");
      }
      ```

3. **Real-Time Intervention System (Core Feature)**
    * Show alerts/notifications in UI
    * Suggest: Healthier swaps, Portion control, Timing advice

4. **Habit Tracking System**
    * Track: Time of meals, Food type (healthy/junk)
    * Identify patterns and store in MongoDB

5. **Health Score System**
    * Calculate a dynamic score based on: Food quality, Frequency of junk food, Meal consistency

6. **Dashboard UI**
    * Show: Daily food logs, Health score, Habit insights
    * Use simple charts (Chart.js or similar)

7. **Gamification (Basic)**
    * Streak tracking
    * Simple challenges (e.g., “No junk for 2 days”)

## 🏗️ System Design Requirements

### 1. Frontend (HTML/CSS/JS)
* **Pages:** Login/Register, Dashboard, Food Log Form
* Use `fetch` API to call backend
* Clean UI (cards, sections, simple charts)
* **Constraint:** Do NOT use React or frontend frameworks. Keep it simple and functional.

### 2. Backend (Node.js + Express)
* REST API structure
* Middleware for authentication (JWT)
* Business logic for: Pattern detection, Health score calculation, Alerts

### 3. Database (MongoDB)
* **Collections:** Users, FoodLogs, Habits, HealthScores, Notifications

### 4. Data Flow
User Input → API → Database → Processing → Prediction → Response → UI Update

### 5. API Design
* `POST /register`
* `POST /login`
* `POST /food-log`
* `GET /dashboard`
* `GET /alerts`

### 6. MVP Plan
* Food logging (manual)
* Rule-based prediction
* Simple alert system
* Basic dashboard

### 7. Folder Structure
```text
/client
   /css
   /js
   index.html

/server
   /controllers
   /models
   /routes
   server.js
```

### 8. Scalability Plan
* Move from rule-based → ML
* Scale MongoDB
* Optimize API performance

## ⚠️ Constraints
* Do NOT use React or frontend frameworks
* Keep frontend simple and functional
* Focus on backend logic and real-time intervention
* Avoid overengineering
