const Cart = require('../models/Cart');
const FoodItem = require('../models/FoodItem');

exports.getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user }).populate('items.foodItem');
        if (!cart) {
            cart = new Cart({ user: req.user, items: [], totalPrice: 0 });
            await cart.save();
        }
        res.json(cart);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

exports.addItemToCart = async (req, res) => {
    try {
        const { foodItemId, quantity } = req.body;
        const food = await FoodItem.findById(foodItemId);
        if (!food) return res.status(404).json({ message: 'Food item not found' });

        let cart = await Cart.findOne({ user: req.user });
        if (!cart) {
            cart = new Cart({ user: req.user, items: [], totalPrice: 0 });
        }

        const itemIndex = cart.items.findIndex(item => item.foodItem.toString() === foodItemId);
        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += quantity;
        } else {
            cart.items.push({ foodItem: foodItemId, quantity });
        }

        // Calculate total price
        let total = 0;
        for (let item of cart.items) {
            const f = await FoodItem.findById(item.foodItem);
            total += f.price * item.quantity;
        }
        cart.totalPrice = total;

        await cart.save();
        res.json(cart);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

exports.removeItemFromCart = async (req, res) => {
    try {
        const cartItemId = req.params.cartItemId; // This is the _id of the item in the array
        const cart = await Cart.findOne({ user: req.user });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        cart.items = cart.items.filter(item => item._id.toString() !== cartItemId);

        let total = 0;
        for (let item of cart.items) {
            const f = await FoodItem.findById(item.foodItem);
            total += f.price * item.quantity;
        }
        cart.totalPrice = total;

        await cart.save();
        res.json(cart);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};
