import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js'
import Student from './student.model.js';

const StudentLeave = sequelize.define('StudentLeave', {
  leaveDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  reason: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Approved', 'Rejected'),
    defaultValue: 'Pending',
  },
});

Student.hasMany(StudentLeave);
StudentLeave.belongsTo(Student);

export default StudentLeave;