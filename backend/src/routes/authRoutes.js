import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { requireAdmin } from '../middleware/auth.js';
const router = Router();
router.post('/login', async (req, res, next) => {
  try {
    const email = String(req.body.email || '').toLowerCase().trim();
    const password = String(req.body.password || '');
    if (!email || !password || email.length > 254 || password.length > 200) return res.status(400).json({ message: 'Informe um e-mail e uma senha válidos.' });
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'E-mail ou senha incorretos.' });
    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, user: { email: user.email, role: user.role } });
  } catch (err) { next(err); }
});
router.get('/me', requireAdmin, (req, res) => res.json({ user: { email: req.user.email, role: req.user.role } }));
export default router;