import { Student, Tutor } from '../models/index.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const SECRET = 'HTC_SECRET_KEY';

export const studentLogin = async (req, res) => {
  const { admissionNo, password } = req.body;
  const student = await Student.findOne({ where: { admissionNo } });

  if (!student || !(await bcrypt.compare(password, student.password)))
    return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: student.id, role: 'student' }, SECRET, { expiresIn: '1d' });
  res.json({ token, student });
};

export const tutorLogin = async (req, res) => {
  const { email, password } = req.body;
  const tutor = await Tutor.findOne({ where: { email } });

  if (!tutor || !(await bcrypt.compare(password, tutor.password)))
    return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: tutor.id, role: 'tutor' }, SECRET, { expiresIn: '1d' });
  res.json({ token, tutor });
};
