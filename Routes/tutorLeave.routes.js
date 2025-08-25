import express from 'express';
import {
  applyTutorLeave,
  getTutorLeaves,
  updateTutorLeaveStatus,
} from '../Controllers/tutorLeave.controller.js';

const router = express.Router();

router.post('/', applyTutorLeave);
router.get('/:id', getTutorLeaves);
router.put('/:id/status', updateTutorLeaveStatus);

export default router;