import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';

const Tutor = sequelize.define('Tutor', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: DataTypes.STRING,
  email: DataTypes.STRING,
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },  
  settings: {
    type: DataTypes.JSON,
    defaultValue: {
      darkMode: false,
      language: 'en',
      timeZone: 'Asia/Kolkata',
    }
  },
  address: DataTypes.STRING,
  subjectExpertise: DataTypes.STRING,

  // New field to track activation status
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  }
});

export default Tutor;
