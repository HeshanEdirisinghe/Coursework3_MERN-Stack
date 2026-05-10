const Order = require('../models/Order');
const Cart = require('../models/Cart');
const FoodItem = require('../models/FoodItem');

exports.placeOrder = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user });
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const orderItems = [];
        for (let item of cart.items) {
            const food = await FoodItem.findById(item.foodItem);
            orderItems.push({
                foodItem: item.foodItem,
                quantity: item.quantity,
                price: food.price
            });
        }

        const order = new Order({
            user: req.user,
            items: orderItems,
            totalAmount: cart.totalPrice,
            status: 'PLACED'
        });

        await order.save();

        // Clear cart
        cart.items = [];
        cart.totalPrice = 0;
        await cart.save();

        res.status(201).json(order);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user }).populate('items.foodItem');
        res.json(orders);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('items.foodItem');
        if (!order) return res.status(404).json({ message: 'Order not found' });
        
        // Ensure user owns the order or is admin
        if (order.user.toString() !== req.user && req.userRole !== 'ADMIN') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        res.json(order);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body; // PLACED, PREPARING, DELIVERED, CANCELLED
        const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json(order);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};
