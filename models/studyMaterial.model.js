import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';
import Tutor from './tutor.model.js';
import Batch from './batch.model.js';

const StudyMaterial = sequelize.define('StudyMaterial', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('Note', 'Video', 'Link', 'Book'),
    allowNull: false,
  }, 
  url: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: DataTypes.STRING,
});

Tutor.hasMany(StudyMaterial);
StudyMaterial.belongsTo(Tutor);

Batch.hasMany(StudyMaterial);
StudyMaterial.belongsTo(Batch);

export default StudyMaterial;
