import express from 'express';
import { uploadMaterial, getMaterialsByBatch } from '../controllers/studyMaterial.controller.js';

const router = express.Router();

router.post('/', uploadMaterial);
router.get('/batch/:batchId', getMaterialsByBatch);

export default router;
