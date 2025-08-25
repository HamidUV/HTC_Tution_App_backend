import express from 'express';
import {
  createNotification,
  getStudentNotifications,
  getTutorNotifications,
  markAsRead,
} from '../Controllers/notification.controller.js';

const router = express.Router();

router.post('/', createNotification);
router.get('/student/:studentId', getStudentNotifications);
router.get('/tutor/:tutorId', getTutorNotifications);
router.put('/:id/read', markAsRead);

export default router;