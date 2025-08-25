import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Tutor from './tutor.model.js';
import Batch from './batch.model.js';

const Homework = sequelize.define('Homework', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  task: DataTypes.TEXT,
  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Completed'),
    defaultValue: 'Pending',
  },
});

Tutor.hasMany(Homework);
Homework.belongsTo(Tutor);

Batch.hasMany(Homework);
Homework.belongsTo(Batch);

export default Homework;
