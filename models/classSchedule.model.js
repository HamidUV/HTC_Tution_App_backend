import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Batch from './batch.model.js';

const ClassSchedule = sequelize.define('ClassSchedule', {
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  startTime: {
    type: DataTypes.STRING,
    allowNull: false
  },
  endTime: {
    type: DataTypes.STRING,
    allowNull: false
  },
  topic: DataTypes.STRING
});

Batch.hasMany(ClassSchedule);
ClassSchedule.belongsTo(Batch);

export default ClassSchedule;
