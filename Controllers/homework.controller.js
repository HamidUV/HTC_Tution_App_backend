import { Homework } from '../models/index.js';

export const createHomework = async (req, res) => {
  try {
    const homework = await Homework.create(req.body);
    res.status(201).json(homework);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getHomeworkByBatch = async (req, res) => {
  try {
    const data = await Homework.findAll({
      where: { BatchId: req.params.batchId },
      order: [['dueDate', 'ASC']],
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const markHomeworkStatus = async (req, res) => {
  try {
    const homework = await Homework.findByPk(req.params.id);
    if (!homework) return res.status(404).json({ error: 'Homework not found' });

    homework.status = req.body.status;
    await homework.save();
    res.json(homework);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
