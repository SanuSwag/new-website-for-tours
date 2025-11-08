import express from 'express';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { ADMIN_USER, ADMIN_PASS, JWT_EXPIRY, JWT_SECRET } from '../config';

const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body as { username?: string; password?: string };

  if (username !== ADMIN_USER || password !== ADMIN_PASS) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const token = jwt.sign(
    { role: 'admin' },
    JWT_SECRET,
    {
      expiresIn: JWT_EXPIRY,
      subject: ADMIN_USER,
    } satisfies SignOptions,
  );

  res.json({ token, expiresIn: JWT_EXPIRY });
});

export default router;


