import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';

const Center = sequelize.define('Center', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: DataTypes.STRING,
});

export default Center;