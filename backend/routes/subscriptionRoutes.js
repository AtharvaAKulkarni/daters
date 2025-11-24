const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscriptionController');

// Routes
router.post('/', subscriptionController.addSubscription);
router.get('/', subscriptionController.getAllSubscriptions);
router.get('/customer/:id', subscriptionController.getSubscriptionByCustomer);

module.exports = router;
