const express = require('express');
const { logFood, getFoodHistory } = require('../controllers/foodController');
const { protect } = require('../middlewares/authMiddleware');
const router = express.Router();

router.route('/')
  .post(protect, logFood)
  .get(protect, getFoodHistory);

module.exports = router;
