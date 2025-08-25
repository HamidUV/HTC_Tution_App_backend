import { Student, Tutor } from '../models/index.js';

export const getStudentProfile = async (req, res) => {
  const student = await Student.findByPk(req.params.id);
  res.json(student);
};

export const updateStudentProfile = async (req, res) => {
  const student = await Student.findByPk(req.params.id);
  Object.assign(student, req.body);
  await student.save();
  res.json(student);
};
