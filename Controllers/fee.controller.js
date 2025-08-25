import { Fee, Student } from '../models/index.js';

export const createFee = async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json(fee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getFeesByStudent = async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const fees = await Fee.findAll({ where: { StudentId: studentId } });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateFeeStatus = async (req, res) => {
  try {
    const fee = await Fee.findByPk(req.params.id);
    if (!fee) return res.status(404).json({ error: 'Fee not found' });

    const { status, paymentDate, modeOfPayment, remarks } = req.body;
    fee.status = status || fee.status;
    fee.paymentDate = paymentDate || fee.paymentDate;
    fee.modeOfPayment = modeOfPayment || fee.modeOfPayment;
    fee.remarks = remarks || fee.remarks;

    await fee.save();
    res.json(fee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllFees = async (req, res) => {
  try {
    const fees = await Fee.findAll({ include: Student });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
