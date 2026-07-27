const express = require('express');
const router = express.Router();
const {
  initiatePayment,
  paymentCallback,
  verifyPayment,
} = require('../controllers/khaltiController');
const { protect } = require('../middleware/auth');

router.post('/initiate', protect, initiatePayment);
router.post('/verify', protect, verifyPayment);
router.get('/callback', paymentCallback);

module.exports = router;
