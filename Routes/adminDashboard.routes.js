import express from 'express';
import { getDashboardStats, createTutor } from '../Controllers/adminDashboard.controller.js';

const router = express.Router();
router.get('/dashboard', getDashboardStats);
router.post('/createtutor', createTutor);

export default router;