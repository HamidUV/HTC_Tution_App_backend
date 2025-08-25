import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Student from './student.model.js';

const StudentAttendance = sequelize.define('StudentAttendance', {
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('Present', 'Absent', 'Leave'),
    allowNull: false,
  },
  remark: DataTypes.STRING,
});

// Associations
Student.hasMany(StudentAttendance);
StudentAttendance.belongsTo(Student);

export default StudentAttendance;
