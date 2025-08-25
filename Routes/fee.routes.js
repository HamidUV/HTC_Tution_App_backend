import express from 'express';
import {
  createFee,
  getFeesByStudent,
  updateFeeStatus,
  getAllFees,
} from '../controllers/fee.controller.js';

const router = express.Router();

router.post('/', createFee);
router.get('/', getAllFees);
router.get('/student/:studentId', getFeesByStudent);
router.put('/:id', updateFeeStatus);

export default router;
