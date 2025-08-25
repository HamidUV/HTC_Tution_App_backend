import { StudentAttendance, Student } from '../models/index.js';

export const markStudentAttendance = async (req, res) => {
  try {
    const { studentId, date, status, remark } = req.body;
    const attendance = await StudentAttendance.create({
      StudentId: studentId,
      date,
      status,
      remark,
    });
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getStudentAttendance = async (req, res) => {
  const data = await StudentAttendance.findAll({
    where: { StudentId: req.params.id },
    order: [['date', 'DESC']],
  });
  res.json(data);
};