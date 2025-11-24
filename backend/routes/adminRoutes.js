
const adminController=require('../controllers/adminController')
const express=require('express')
const router=express.Router()
const verifyToken = require('../middleware/authMiddleware');
router.post('/addItem', verifyToken, adminController.addMenuItem)
router.post('/login', adminController.adminLogin);
router.put('/updateStatus/:id', verifyToken, adminController.updateStatus);
module.exports = router;
