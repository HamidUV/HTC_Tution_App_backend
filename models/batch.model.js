import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';

const Batch = sequelize.define('Batch', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  subject: DataTypes.STRING,
  class: DataTypes.STRING,
  type: DataTypes.ENUM('Weekday', 'Weekend', 'Crash'),
  status: {
    type: DataTypes.STRING,
    defaultValue: 'Active',
  },
});

export default Batch;