import sequelize from '../Config/db.js';
import Center from './center.model.js';
import Student from './student.model.js';
import Tutor from './tutor.model.js';
import Batch from './batch.model.js';
import StudentAttendance from './studentAttendance.model.js';
import TutorAttendance from './tutorAttendance.model.js';
import StudentLeave from './studentLeave.model.js';
import TutorLeave from './tutorLeave.model.js';
import Fee from './fee.model.js';
import StudyMaterial from './studyMaterial.model.js';
import Homework from './homework.model.js';
import ExamResult from './examResult.model.js';
import Notification from './notification.model.js';
import ClassSchedule from './classSchedule.model.js';

Student.hasMany(Notification);
Notification.belongsTo(Student);

Tutor.hasMany(Notification);
Notification.belongsTo(Tutor);

Student.hasMany(ExamResult);
ExamResult.belongsTo(Student);

Tutor.hasMany(ExamResult);
ExamResult.belongsTo(Tutor);

Batch.hasMany(ExamResult);
ExamResult.belongsTo(Batch);

Tutor.hasMany(StudyMaterial);
StudyMaterial.belongsTo(Tutor);

Batch.hasMany(StudyMaterial);
StudyMaterial.belongsTo(Batch);

Tutor.hasMany(Homework);
Homework.belongsTo(Tutor);

Batch.hasMany(Homework);
Homework.belongsTo(Batch);

Student.hasMany(Fee);
Fee.belongsTo(Student);

Student.hasMany(StudentLeave);
StudentLeave.belongsTo(Student);

Tutor.hasMany(TutorLeave);
TutorLeave.belongsTo(Tutor);

Student.hasMany(StudentAttendance);
StudentAttendance.belongsTo(Student);

Tutor.hasMany(TutorAttendance);
TutorAttendance.belongsTo(Tutor);


// Associations
Center.hasMany(Student);
Student.belongsTo(Center);

Center.hasMany(Tutor);
Tutor.belongsTo(Center);

Center.hasMany(Batch);
Batch.belongsTo(Center);

Tutor.hasMany(Batch);
Batch.belongsTo(Tutor);

Batch.hasMany(Student);
Student.belongsTo(Batch);

export {
  sequelize,
  Center,
  Student,
  Tutor,
  Batch,
  StudentAttendance,
  TutorAttendance,
  StudentLeave,
  TutorLeave,
  Fee,
  StudyMaterial,
  Homework,
  ExamResult,
  Notification,
  ClassSchedule
};
