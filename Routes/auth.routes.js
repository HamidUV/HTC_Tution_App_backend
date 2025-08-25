import express from 'express';
import { studentLogin, tutorLogin } from '../Controllers/auth.controller.js';

const router = express.Router();
router.post('/student', studentLogin);
router.post('/tutor', tutorLogin);

export default router;