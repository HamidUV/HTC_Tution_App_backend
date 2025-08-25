import express from 'express';
import {
  markTutorAttendance,
  getTutorAttendance,
} from '../Controllers/tutorAttendance.controller.js';

const router = express.Router();

router.post('/', markTutorAttendance);
router.get('/:id', getTutorAttendance);

export default router;