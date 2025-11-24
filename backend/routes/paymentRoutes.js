const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// Routes
router.post('/', paymentController.addPayment);
router.get('/', paymentController.getAllPayments);
router.get('/customer/:id', paymentController.getPaymentsByCustomer);

module.exports = router;
