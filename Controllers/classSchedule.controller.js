import { ClassSchedule, Batch } from '../models/index.js';
import { Op } from 'sequelize';

export const createSchedule = async (req, res) => {
  try {
    const schedule = await ClassSchedule.create(req.body);
    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



export const getScheduleByDate = async (req, res) => {
  try {
    const { date } = req.query;
    const schedules = await ClassSchedule.findAll({
      where: { date },
      include: [Batch],
      order: [['startTime', 'ASC']]
    });

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
