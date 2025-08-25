import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Student from './student.model.js';

const Fee = sequelize.define('Fee', {
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Paid'),
    defaultValue: 'Pending',
  },
  paymentDate: DataTypes.DATEONLY,
  modeOfPayment: {
    type: DataTypes.STRING,
    defaultValue: 'Not Paid',
  },
  remarks: DataTypes.STRING,
  breakdown: {
    type: DataTypes.JSON,
    defaultValue: {}, // Example: { tuition: 500, material: 200, misc: 100 }
  },
});

// Associations
Student.hasMany(Fee);
Fee.belongsTo(Student);

export default Fee;