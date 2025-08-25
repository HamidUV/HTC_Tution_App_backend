import express from 'express';
import { createCenter, getAllCenters } from '../Controllers/center.controller.js';

const router = express.Router();

router.post('/', createCenter);
router.get('/', getAllCenters);

export default router;
