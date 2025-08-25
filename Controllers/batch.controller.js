import { Batch, Center, Tutor } from '../models/index.js';

export const createBatch = async (req, res) => {
  try {
    const batch = await Batch.create(req.body);
    res.status(201).json(batch);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllBatches = async (req, res) => {
  const batches = await Batch.findAll({ include: [Center, Tutor] });
  res.json(batches);
};
