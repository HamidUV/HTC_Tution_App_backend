import express from 'express';
import { createStudent, getAllStudents } from '../Controllers/student.controller.js';

const router = express.Router();

router.post('/', createStudent);
router.get('/', getAllStudents);

export default router;