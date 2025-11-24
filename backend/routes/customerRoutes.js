const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');

// Routes
router.post('/register', customerController.registerCustomer);
router.post('/login', customerController.loginCustomer);
router.post('/logout', customerController.logout);
router.get('/:id', customerController.getCustomerProfile);

module.exports = router;
