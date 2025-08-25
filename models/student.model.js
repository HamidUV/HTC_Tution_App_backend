import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';

const Student = sequelize.define('Student', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  admissionNo: {
    type: DataTypes.STRING,
    unique: true,
  },
  grade: DataTypes.STRING,
  board: DataTypes.ENUM('State', 'CBSE', 'ICSE'),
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
  feeStatus: {
    type: DataTypes.STRING,
    defaultValue: 'Pending',
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'Active',
  },
});

export default Student;
