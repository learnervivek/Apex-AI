import express from 'express';
import { 
    addPerformance, 
    getPerformance, 
    getPerformanceSummary 
} from '../controllers/performanceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, addPerformance);
router.route('/:userId').get(protect, getPerformance);
router.route('/summary/:userId').get(protect, getPerformanceSummary);

export default router;
