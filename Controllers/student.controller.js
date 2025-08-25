import { Student, Batch, Center } from '../models/index.js';

export const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllStudents = async (req, res) => {
  const students = await Student.findAll({ include: [Batch, Center] });
  res.json(students);
};