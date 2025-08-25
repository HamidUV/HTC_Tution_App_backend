import express from 'express';
import { createSchedule, getScheduleByDate } from '../Controllers/classSchedule.controller.js';

const router = express.Router();

router.post('/', createSchedule);           // Admin creates
router.get('/', getScheduleByDate);         // View by date (query param)

export default router;