import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();

function makeToken(id) { return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' }); }
function publicUser(user) { return { id: user._id, name: user.name, email: user.email }; }

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6) return res.status(400).json({ message: 'Enter your name, a valid email and a password with at least 6 characters.' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'An account with this email already exists.' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    res.status(201).json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (error) { res.status(500).json({ message: 'Could not create your account.' }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
    res.json({ token: makeToken(user._id), user: publicUser(user) });
  } catch { res.status(500).json({ message: 'Could not sign you in.' }); }
});

router.get('/me', protect, async (req, res) => {
  const user = await User.findById(req.userId).select('-password');
  if (!user) return res.status(404).json({ message: 'Account not found.' });
  res.json({ user: publicUser(user) });
});
export default router;
