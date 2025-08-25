import { Center } from '../models/index.js';

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import {
  Tutor,
  Batch,
  TutorAttendance,
  TutorLeave,
  StudyMaterial
} from '../models/index.js';
import { Op } from 'sequelize';

export const getTutorHomePage = async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Get tutor and batch
    const tutor = await Tutor.findByPk(id, { include: [Batch] });

    if (!tutor) return res.status(404).json({ error: 'Tutor not found' });

    // 2. Weekly Schedule
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay()); // Sunday
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6); // Saturday

    const weeklyBatches = await Batch.findAll({
      where: {
        TutorId: id,
      }
    });

    // 3. Today’s Classes
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const todayClasses = await Batch.findAll({
      where: {
        TutorId: id,
        class: { [Op.ne]: null },
        createdAt: {
          [Op.gte]: new Date(today + "T00:00:00"),
          [Op.lt]: new Date(today + "T23:59:59"),
        },
      }
    });

    // 4. Total Attendance Count
    const totalAttendance = await TutorAttendance.count({ where: { TutorId: id } });

    // 5. Leaves
    const allLeaves = await TutorLeave.findAll({ where: { TutorId: id } });
    const takenLeaves = allLeaves.length;
    const availableLeaves = 12 - takenLeaves; // 🎯 Assume 12/year, can change logic

    // 6. Next Planned Leave
    const nextLeave = await TutorLeave.findOne({
      where: {
        TutorId: id,
        leaveDate: { [Op.gte]: new Date() }
      },
      order: [['leaveDate', 'ASC']]
    });

    res.json({
      tutor,
      weeklySchedule: weeklyBatches,
      todayClasses,
      attendance: {
        totalDays: totalAttendance,
      },
      leaves: {
        available: availableLeaves,
        taken: takenLeaves,
        nextPlanned: nextLeave || null
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



const JWT_SECRET = 'HTC_SECRET_KEY';

export const tutorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const tutor = await Tutor.findOne({ where: { email } });

    if (!tutor) return res.status(404).json({ error: 'Tutor not found' });

    // Simple plain-text password check
    if (tutor.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // const isMatch = await bcrypt.compare(password, tutor.password);
    // if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: tutor.id, role: 'tutor' }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, tutor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




export const createTutor = async (req, res) => {
  try {
    const tutor = await Tutor.create(req.body);
    res.status(201).json(tutor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllTutors = async (req, res) => {
  const tutors = await Tutor.findAll({ include: Center });
  res.json(tutors);
};


export const getTutorById = async(req,res) => {
  try {
    const id  = req.params.id;
    const tutor = await Tutor.findByPk(id);
    if(!tutor) return res.status(404).json({error: 'Tutor not found'});
    res.json(tutor);
  } catch (error) {
    
  }
}


export const updateTutor = async (req, res) => {
  try {
    const id = req.params.id;
    const tutor = await Tutor.findByPk(id);
    if (!tutor) return res.status(404).json({ error: 'Tutor not found' });
    await tutor.update(req.body);
    res.json(tutor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const activateAndDeactivateTutor = async (req, res) => {
  try {
    const id = req.params.id;

    const tutor = await Tutor.findByPk(id);
    if (!tutor) {
      return res.status(404).json({ message: 'Tutor not found' });
    }

    // Toggle isActive
    tutor.isActive = !tutor.isActive;
    await tutor.save();

    res.status(200).json({
      message: `Tutor has been ${tutor.isActive ? 'activated' : 'deactivated'}`,
      tutor,
    });
  } catch (error) {
    console.error('Error toggling tutor status:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


export const getTutorBatches = async (req, res) => {
  try {
    const id = req.params.id;
    const tutorbatches = await Tutor.findByPk(id)
    res.json(tutorbatches);
  } catch (error) {
    res.status(500).json({error: error.message })
  }
}


// export const getTutorSchedules = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const schedules = await TutorSchedule.findAll({ where: { TutorId: id } });
//     res.json(schedules);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   } 
// }


