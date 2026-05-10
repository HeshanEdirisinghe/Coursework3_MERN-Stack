const express = require('express');
const foodController = require('../controllers/foodController');
const { auth, adminAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/', foodController.getAllFoodItems);
router.get('/:id', foodController.getFoodItemById);
router.post('/', adminAuth, foodController.createFoodItem);
router.put('/:id', adminAuth, foodController.updateFoodItem);
router.delete('/:id', adminAuth, foodController.deleteFoodItem);

module.exports = router;
