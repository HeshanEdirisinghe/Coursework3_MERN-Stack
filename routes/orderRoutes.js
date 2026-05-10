const express = require('express');
const orderController = require('../controllers/orderController');
const { auth, adminAuth } = require('../middleware/auth');
const router = express.Router();

router.post('/place', auth, orderController.placeOrder);
router.get('/my-orders', auth, orderController.getMyOrders);
router.get('/:id', auth, orderController.getOrderById);
router.patch('/:id/status', adminAuth, orderController.updateOrderStatus);

module.exports = router;
