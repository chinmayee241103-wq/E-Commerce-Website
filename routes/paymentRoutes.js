import express from 'express';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import { protect } from '../middleware/auth.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
const router = express.Router();

function getRazorpay() {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) throw new Error('Add your Razorpay test keys to server/.env first.');
  return new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
}

// The server calculates the total from MongoDB. It never trusts a price sent by the browser.
router.post('/create-order', protect, async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Your cart is empty.' });
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) return res.status(400).json({ message: 'One of the items is unavailable or has an invalid quantity.' });
      total += product.price * quantity;
    }
    const delivery = total >= 999 ? 0 : 49;
    total += delivery;
    const razorpayOrder = await getRazorpay().orders.create({ amount: Math.round(total * 100), currency: 'INR', receipt: `cartnest_${Date.now()}` });
    res.json({ orderId: razorpayOrder.id, amount: razorpayOrder.amount, currency: razorpayOrder.currency, keyId: process.env.RAZORPAY_KEY_ID });
  } catch (error) { res.status(400).json({ message: error.message || 'Could not start payment.' }); }
});

router.post('/verify', protect, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, items, address } = req.body;
    const razorpay = getRazorpay();
    const gatewayOrder = await razorpay.orders.fetch(razorpay_order_id);
    const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`).digest('hex');
    const a = Buffer.from(expected); const b = Buffer.from(razorpay_signature || '');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(400).json({ message: 'Payment verification failed. No order was saved.' });

    const savedItems = []; let total = 0;
    for (const item of items || []) {
      const product = await Product.findById(item.productId);
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) return res.status(400).json({ message: 'An item is no longer available. Contact support with your payment ID.' });
      savedItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity });
      total += product.price * quantity;
    }
    total += total >= 999 ? 0 : 49;
    if (Number(gatewayOrder.amount) !== Math.round(total * 100) || gatewayOrder.currency !== 'INR') return res.status(400).json({ message: 'The paid amount does not match this cart. Please contact support.' });
    const order = await Order.create({ user: req.userId, items: savedItems, total, address, paymentId: razorpay_payment_id, paymentStatus: 'paid' });
    for (const item of savedItems) await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    res.status(201).json({ message: 'Payment verified and order placed.', order });
  } catch (error) { res.status(500).json({ message: 'Payment was received but order saving needs support. Payment ID: ' + (req.body.razorpay_payment_id || 'not available') }); }
});

router.get('/my-orders', protect, async (req, res) => {
  const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(orders);
});
export default router;
