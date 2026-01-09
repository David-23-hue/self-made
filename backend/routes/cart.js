import express from 'express';
import Cart from '../models/Cart.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get cart
router.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json(cart || { items: [] });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch cart', error });
  }
});

// Add to cart
router.post('/:userId/items', authenticateToken, async (req, res) => {
  try {
    const { productId, quantity, price, size, color } = req.body;
    
    let cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) {
      cart = new Cart({ userId: req.params.userId, items: [] });
    }

    const existingItem = cart.items.find(item => item.productId === productId && item.size === size && item.color === color);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity, price, size, color });
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add to cart', error });
  }
});

// Remove from cart
router.delete('/:userId/items/:itemId', authenticateToken, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (cart) {
      cart.items = cart.items.filter(item => item._id.toString() !== req.params.itemId);
      await cart.save();
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove from cart', error });
  }
});

// Clear cart
router.delete('/:userId', authenticateToken, async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.params.userId });
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to clear cart', error });
  }
});

export default router;
