import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Student from './student.model.js';
import Tutor from './tutor.model.js';
import Batch from './batch.model.js';

const ExamResult = sequelize.define('ExamResult', {
  examType: {
    type: DataTypes.ENUM('Unit Test', 'Chapter Test', 'Term Exam', 'Monthly Test'),
    allowNull: false,
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  score: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  totalMarks: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  examDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  remarks: DataTypes.STRING,
});

// Associations
Student.hasMany(ExamResult);
ExamResult.belongsTo(Student);

Tutor.hasMany(ExamResult);
ExamResult.belongsTo(Tutor);

Batch.hasMany(ExamResult);
ExamResult.belongsTo(Batch);

export default ExamResult;
