import { StudyMaterial } from '../models/index.js';

export const uploadMaterial = async (req, res) => {
  try {
    const material = await StudyMaterial.create(req.body);
    res.status(201).json(material);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMaterialsByBatch = async (req, res) => {
  try {
    const materials = await StudyMaterial.findAll({
      where: { BatchId: req.params.batchId },
      order: [['createdAt', 'DESC']],
    });
    res.json(materials);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
