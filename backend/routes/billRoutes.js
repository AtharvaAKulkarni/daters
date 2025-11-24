const express = require('express');
const router = express.Router();
const billController = require('../controllers/billController');
const verifyToken = require('../middleware/authMiddleware');
// Routes
router.get('/customer/:customer_id', verifyToken, billController.getBillsByCustomerId);

module.exports = router;
