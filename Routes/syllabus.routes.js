import express from 'express';
import { createSyllabus,getSyllabus,getSyllabusList } from '../Controllers/syllabus.controller.js';

const router = express.Router();

router.post('/createsyllabus', createSyllabus);
router.get('/getsyllabus', getSyllabus);
router.get('/getsyllabuslist',getSyllabusList);

export default router;
