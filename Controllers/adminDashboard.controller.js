import {
    Student,
    Tutor,
    Batch,
    Fee,
    StudentAttendance,
    TutorAttendance,
    StudentLeave,
    Homework,
    StudyMaterial,
    sequelize,
  } from '../models/index.js';
  import { Op, fn, col, literal } from 'sequelize';
  
  export const getDashboardStats = async (req, res) => {
    try {
      const [
        totalStudents,
        totalTutors,
        activeBatches,
        totalFees,
        feesToday,
        feesThisWeek,
        studentPresentToday,
        tutorPresentToday,
        recentActivities
      ] = await Promise.all([
        Student.count(),
        Tutor.count(),
        Batch.count({ where: { status: 'Active' } }),
        Fee.sum('amount', { where: { status: 'Paid' } }),
        Fee.sum('amount', {
          where: {
            status: 'Paid',
            paymentDate: new Date(),
          },
        }),
        Fee.sum('amount', {
          where: {
            status: 'Paid',
            paymentDate: {
              [Op.gte]: new Date(new Date() - 7 * 24 * 60 * 60 * 1000),
            },
          },
        }),
        StudentAttendance.count({
          where: {
            date: new Date(),
            status: 'Present',
          },
        }),
        TutorAttendance.count({
          where: {
            date: new Date(),
            status: 'Present',
          },
        }),
        getRecentActivities()
      ]);
  
      res.json({
        totalStudents,
        totalTutors,
        activeBatches,
        feeStats: {
          totalCollected: totalFees || 0,
          today: feesToday || 0,
          thisWeek: feesThisWeek || 0,
        },
        attendanceToday: {
          studentPresent: studentPresentToday,
          tutorPresent: tutorPresentToday,
        },
        recentActivities,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  // Recent Activities
  const getRecentActivities = async () => {
    const [leaves, homeworks, materials] = await Promise.all([
      StudentLeave.findAll({ limit: 3, order: [['createdAt', 'DESC']] }),
      Homework.findAll({ limit: 3, order: [['createdAt', 'DESC']] }),
      StudyMaterial.findAll({ limit: 3, order: [['createdAt', 'DESC']] }),
    ]);
  
    return {
      recentLeaves: leaves,
      recentHomeworks: homeworks,
      recentMaterials: materials,
    };
  };
  


export const createTutor = (req,res) => {
  const tutor = new Tutor(req.body);
  tutor
    .save()
    .then((result) => {
      res.json(result);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
} 