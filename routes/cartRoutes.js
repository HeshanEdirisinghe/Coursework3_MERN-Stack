const express = require('express');
const cartController = require('../controllers/cartController');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, cartController.getCart);
router.post('/add', auth, cartController.addItemToCart);
router.delete('/remove/:cartItemId', auth, cartController.removeItemFromCart);

module.exports = router;
