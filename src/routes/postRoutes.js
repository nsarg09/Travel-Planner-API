import express from 'express';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate); 

router.get('/', (req, res) => {
  res.json({ message: 'Get all posts' });
});

export default router;