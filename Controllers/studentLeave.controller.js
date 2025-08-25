import { StudentLeave } from '../models/index.js';

export const applyStudentLeave = async (req, res) => {
  try {
    const { studentId, leaveDate, reason } = req.body;
    const leave = await StudentLeave.create({
      StudentId: studentId,
      leaveDate,
      reason,
    });
    res.status(201).json(leave);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getStudentLeaves = async (req, res) => {
  const leaves = await StudentLeave.findAll({
    where: { StudentId: req.params.id },
    order: [['leaveDate', 'DESC']],
  });
  res.json(leaves);
};

export const updateStudentLeaveStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  try {
    const leave = await StudentLeave.findByPk(id);
    if (!leave) return res.status(404).json({ error: 'Leave not found' });
    leave.status = status;
    await leave.save();
    res.json(leave);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
