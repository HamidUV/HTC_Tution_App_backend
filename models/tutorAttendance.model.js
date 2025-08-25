import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Tutor from './tutor.model.js';

const TutorAttendance = sequelize.define('TutorAttendance', {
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
Tutor.hasMany(TutorAttendance);
TutorAttendance.belongsTo(Tutor);

export default TutorAttendance;