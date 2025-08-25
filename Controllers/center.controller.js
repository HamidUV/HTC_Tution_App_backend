import { Center } from '../models/index.js';

export const createCenter = async (req, res) => {
  try {
    const center = await Center.create(req.body);
    res.status(201).json(center);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllCenters = async (req, res) => {
  const centers = await Center.findAll();
  res.json(centers);
};