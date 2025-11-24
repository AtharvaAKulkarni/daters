const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');

// Routes
router.post('/', feedbackController.submitFeedback);
router.get('/', feedbackController.getAllFeedback);
router.get('/customer/:id', feedbackController.getFeedbackByCustomer);

module.exports = router;
