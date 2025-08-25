import express from 'express';
import {
  uploadExamResult,
  getResultsByStudent,
  getResultsByBatch,
} from '../Controllers/examResult.controller.js';

const router = express.Router();

router.post('/', uploadExamResult);
router.get('/student/:studentId', getResultsByStudent);
router.get('/batch/:batchId', getResultsByBatch);

export default router;