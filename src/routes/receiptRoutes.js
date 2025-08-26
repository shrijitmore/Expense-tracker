import express from 'express';
import multer from 'multer';
import { uploadReceipt } from '../controllers/receiptController.js';

const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

const router = express.Router();

router.post('/upload', upload.single('file'), uploadReceipt);

export default router;