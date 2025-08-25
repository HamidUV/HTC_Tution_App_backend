import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Student from './student.model.js';
import Tutor from './tutor.model.js';

const Notification = sequelize.define('Notification', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('Class', 'Event', 'Homework', 'Fee', 'Leave', 'General'),
    defaultValue: 'General',
  },
  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

// Optional relations (nullable if broadcast)
Student.hasMany(Notification);
Notification.belongsTo(Student);

Tutor.hasMany(Notification);
Notification.belongsTo(Tutor);

export default Notification;
