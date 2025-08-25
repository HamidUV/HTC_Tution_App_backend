import express from 'express';
import dotenv from 'dotenv';
import centerRoutes from './Routes/center.routes.js';
import studentRoutes from './Routes/student.routes.js';
import tutorRoutes from './Routes/tutor.routes.js';
import batchRoutes from './Routes/batch.routes.js';
import studentAttendanceRoutes from './Routes/studentAttendance.routes.js';
import tutorAttendanceRoutes from './Routes/tutorAttendance.routes.js';
import studentLeaveRoutes from './Routes/studentLeave.routes.js';
import tutorLeaveRoutes from './Routes/tutorLeave.routes.js';
import feeRoutes from './Routes/fee.routes.js';
import studyMaterialRoutes from './Routes/studyMaterial.routes.js';
import homeworkRoutes from './Routes/homework.routes.js';  
import examResultRoutes from './Routes/examResult.routes.js';
import notificationRoutes from './Routes/notification.routes.js';
import adminDashboardRoutes from './Routes/adminDashboard.routes.js';
import authRoutes from './Routes/auth.routes.js';
import scheduleRoutes from './Routes/classSchedule.routes.js';
import syllabusRoutes from './Routes/syllabus.routes.js';

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/centers', centerRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/tutors', tutorRoutes);
app.use('/api/batches', batchRoutes);
app.use('/api/attendance/students', studentAttendanceRoutes);
app.use('/api/attendance/tutors', tutorAttendanceRoutes);
app.use('/api/leaves/students', studentLeaveRoutes);
app.use('/api/leaves/tutors', tutorLeaveRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/materials', studyMaterialRoutes);
app.use('/api/homeworks', homeworkRoutes);   
app.use('/api/exams', examResultRoutes); 
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminDashboardRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/syllabus', syllabusRoutes);

// Import Routes (placeholder)
// import studentRoutes from './routes/student.routes.js';
// app.use('/api/students', studentRoutes);

export default app;