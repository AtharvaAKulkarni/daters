const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const verifyToken = require('../middleware/authMiddleware'); // ✅ import

// ✅ Protect these routes with JWT
router.post('/', verifyToken, orderController.placeOrder);
router.get('/', verifyToken, orderController.getAllOrders);
router.get('/completed', verifyToken, orderController.getCompletedOrders);
router.get('/customer/:id', verifyToken, orderController.getCustomerOrders);

module.exports = router;
