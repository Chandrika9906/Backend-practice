import express from 'express';
import { assignTask } from '../controllers/taskController.js';
import { protect, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/assign', protect, isAdmin, assignTask);

export default router;
