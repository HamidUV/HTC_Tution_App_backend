import { ExamResult } from '../models/index.js';

export const uploadExamResult = async (req, res) => {
  try {
    const result = await ExamResult.create(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getResultsByStudent = async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const results = await ExamResult.findAll({
      where: { StudentId: studentId },
      order: [['examDate', 'DESC']],
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getResultsByBatch = async (req, res) => {
  try {
    const batchId = req.params.batchId;
    const results = await ExamResult.findAll({
      where: { BatchId: batchId },
      order: [['examDate', 'DESC']],
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
