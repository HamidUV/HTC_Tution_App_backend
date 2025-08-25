import express from 'express';
import { createTutor, getAllTutors, getTutorHomePage, tutorLogin , getTutorById, updateTutor, activateAndDeactivateTutor} from '../Controllers/tutor.controller.js';

const router = express.Router();

router.post('/login', tutorLogin);
router.post('/', createTutor);
router.get('/', getAllTutors);
router.get('/home/:id', getTutorHomePage);
router.get('/gettutorbyid/:id', getTutorById);
router.put('/updatetutor/:id', updateTutor);
router.patch('/tutors/:id/toggle-active', activateAndDeactivateTutor);

export default router;