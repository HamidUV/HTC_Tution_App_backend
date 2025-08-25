import { TutorLeave } from '../models/index.js';

export const applyTutorLeave = async (req, res) => {
  try {
    const { tutorId, leaveDate, reason } = req.body;
    const leave = await TutorLeave.create({
      TutorId: tutorId,
      leaveDate,
      reason,
    });
    res.status(201).json(leave);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTutorLeaves = async (req, res) => {
  const leaves = await TutorLeave.findAll({
    where: { TutorId: req.params.id },
    order: [['leaveDate', 'DESC']],
  });
  res.json(leaves);
};

export const updateTutorLeaveStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  try {
    const leave = await TutorLeave.findByPk(id);
    if (!leave) return res.status(404).json({ error: 'Leave not found' });
    leave.status = status;
    await leave.save();
    res.json(leave);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};