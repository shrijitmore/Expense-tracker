import express from 'express';
import authRoutes from './authRoutes.js';
import receiptRoutes from './receiptRoutes.js';
import transactionRoutes from './transactionRoutes.js';
import askRoutes from './askRoutes.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/receipts', authenticateToken, receiptRoutes);
router.use('/transactions', authenticateToken, transactionRoutes);
router.use('/ask', authenticateToken, askRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

export default router;