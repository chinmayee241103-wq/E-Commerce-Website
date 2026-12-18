import express from 'express';
import Product from '../models/Product.js';
const router = express.Router();
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
    if (req.query.search) filter.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { brand: { $regex: req.query.search, $options: 'i' } },
      { category: { $regex: req.query.search, $options: 'i' } }
    ];
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch { res.status(500).json({ message: 'Could not load products.' }); }
});
router.get('/:id', async (req, res) => {
  try { const product = await Product.findById(req.params.id); if (!product) return res.status(404).json({ message: 'Product not found.' }); res.json(product); }
  catch { res.status(400).json({ message: 'Invalid product id.' }); }
});
export default router;
