import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Tutor from './tutor.model.js';

const TutorLeave = sequelize.define('TutorLeave', {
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

Tutor.hasMany(TutorLeave);
TutorLeave.belongsTo(Tutor);

export default TutorLeave;