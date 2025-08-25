import { TutorAttendance } from '../models/index.js';

export const markTutorAttendance = async (req, res) => {
  try {
    const { tutorId, date, status, remark } = req.body;
    const attendance = await TutorAttendance.create({
      TutorId: tutorId,
      date,
      status,
      remark,
    });
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTutorAttendance = async (req, res) => {
  const data = await TutorAttendance.findAll({
    where: { TutorId: req.params.id },
    order: [['date', 'DESC']],
  });
  res.json(data);
};



