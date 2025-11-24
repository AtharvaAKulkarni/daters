const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

// Routes
router.get('/', menuController.getAllMenu);
router.get('/:id', menuController.getMenuItemById);
router.post('/', menuController.addMenuItem);
router.put('/:id', menuController.updateMenuItem);
router.delete('/:id', menuController.deleteMenuItem);

module.exports = router;
