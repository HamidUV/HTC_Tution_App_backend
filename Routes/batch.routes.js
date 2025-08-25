import express from 'express';
import { createBatch, getAllBatches } from '../Controllers/batch.controller.js';

const router = express.Router();

router.post('/', createBatch);
router.get('/', getAllBatches);

export default router;