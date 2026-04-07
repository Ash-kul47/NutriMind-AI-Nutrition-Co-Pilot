const express = require('express');
const { getLatestScore, getScoreHistory, generateManualScore } = require('../controllers/healthController');
const { protect } = require('../middlewares/authMiddleware');
const router = express.Router();

router.route('/')
  .get(protect, getLatestScore)
  .post(protect, generateManualScore); // Optional endpoint to manually update

router.route('/history')
  .get(protect, getScoreHistory);

module.exports = router;
