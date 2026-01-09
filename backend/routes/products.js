import express from 'express';
import Product from '../models/Product.js';
import { authenticateToken, authorizeAdmin } from '../middleware/auth.js';

const router = express.Router();

// Sample products used as a fallback when DB is empty or unreachable
const SAMPLE_PRODUCTS = [
  {
    _id: 'sample1',
    name: 'Classic Black Dress',
    description: 'Timeless silhouette in premium fabric.',
    category: 'dresses',
    price: 79.99,
    image: '/images/sample-dress-1.jpg'
  },
  {
    _id: 'sample2',
    name: 'Sage Green Top',
    description: 'Lightweight and breathable.',
    category: 'tops',
    price: 39.99,
    image: '/images/sample-top-1.jpg'
  },
  {
    _id: 'sample3',
    name: 'Tan Linen Pants',
    description: 'Comfortable everyday wear.',
    category: 'bottoms',
    price: 59.99,
    image: '/images/sample-pants-1.jpg'
  }
];

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    // If DB returned nothing, fall back to sample products so frontend works offline
    if (!products || products.length === 0) {
      return res.json(SAMPLE_PRODUCTS);
    }
    res.json(products);
  } catch (error) {
    // Return sample products on DB error (allows frontend to function locally)
    console.error('Products fetch error:', error);
    res.json(SAMPLE_PRODUCTS);
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch product', error });
  }
});

// Create product (admin only)
router.post('/', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create product', error });
  }
});

// Update product (admin only)
router.put('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update product', error });
  }
});

// Delete product (admin only)
router.delete('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete product', error });
  }
});

export default router;
