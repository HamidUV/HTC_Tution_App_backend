import { DataTypes } from 'sequelize';
import sequelize from '../Config/db.js';

const Syllabus = sequelize.define('Syllabus', {
  board: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  class: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  medium: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  academicYear: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  courseCode: {
    type: DataTypes.STRING,
  },
  description: {
    type: DataTypes.TEXT,
  },
  learningObjectives: {
    type: DataTypes.JSON, // array of strings
  },
  contentModules: {
    type: DataTypes.JSON, // array of modules with title, description, and topics
  },
  assessmentCriteria: {
    type: DataTypes.JSON, // array of { title, weightage, minPassing, description }
  },
  referenceMaterials: {
    type: DataTypes.JSON, // array of strings (books, links, etc.)
  },
  attachments: {
    type: DataTypes.JSON, // file metadata (optional)
  },
  status: {
    type: DataTypes.ENUM('draft', 'published'),
    defaultValue: 'draft',
  }
});

export default Syllabus;
