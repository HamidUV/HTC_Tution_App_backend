import express from 'express';
import {
  createHomework,
  getHomeworkByBatch,
  markHomeworkStatus,
} from '../controllers/homework.controller.js';

const router = express.Router();

router.post('/', createHomework);
router.get('/batch/:batchId', getHomeworkByBatch);
router.put('/:id/status', markHomeworkStatus);

export default router;