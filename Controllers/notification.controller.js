import { Notification } from '../models/index.js';

export const createNotification = async (req, res) => {
  try {
    const note = await Notification.create(req.body);
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getStudentNotifications = async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const notifications = await Notification.findAll({
      where: { StudentId: studentId },
      order: [['createdAt', 'DESC']],
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTutorNotifications = async (req, res) => {
  try {
    const tutorId = req.params.tutorId;
    const notifications = await Notification.findAll({
      where: { TutorId: tutorId },
      order: [['createdAt', 'DESC']],
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const note = await Notification.findByPk(req.params.id);
    if (!note) return res.status(404).json({ error: 'Notification not found' });
    note.isRead = true;
    await note.save();
    res.json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
