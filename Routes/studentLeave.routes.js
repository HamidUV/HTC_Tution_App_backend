import express from 'express';
import {
  applyStudentLeave,
  getStudentLeaves,
  updateStudentLeaveStatus,
} from '../controllers/studentLeave.controller.js';

const router = express.Router();

router.post('/', applyStudentLeave);
router.get('/:id', getStudentLeaves);
router.put('/:id/status', updateStudentLeaveStatus);

export default router;