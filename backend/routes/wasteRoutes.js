const express = require('express');
const router = express.Router();
const wasteController = require('../controllers/wasteController');

// Routes
router.post('/', wasteController.addWaste);
router.get('/', wasteController.getAllWaste);

module.exports = router;
