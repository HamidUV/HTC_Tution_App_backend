import express from 'express';
import {
  markStudentAttendance,
  getStudentAttendance,
} from '../Controllers/studentAttendance.controller.js';

const router = express.Router();

router.post('/', markStudentAttendance);
router.get('/:id', getStudentAttendance);

export default router;