const FoodItem = require('../models/FoodItem');

exports.getAllFoodItems = async (req, res) => {
    try {
        const foods = await FoodItem.find().populate('category');
        res.json(foods);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

exports.getFoodItemById = async (req, res) => {
    try {
        const food = await FoodItem.findById(req.params.id).populate('category');
        if (!food) return res.status(404).json({ message: 'Food item not found' });
        res.json(food);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

exports.createFoodItem = async (req, res) => {
    try {
        const { name, description, price, status, category } = req.body;
        const food = new FoodItem({ name, description, price, status, category });
        await food.save();
        res.status(201).json(food);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

exports.updateFoodItem = async (req, res) => {
    try {
        const food = await FoodItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!food) return res.status(404).json({ message: 'Food item not found' });
        res.json(food);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

exports.deleteFoodItem = async (req, res) => {
    try {
        const food = await FoodItem.findByIdAndDelete(req.params.id);
        if (!food) return res.status(404).json({ message: 'Food item not found' });
        res.status(204).send();
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};
