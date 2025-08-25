import Syllabus from '../models/syllabus.model.js';

export const createSyllabus = async (req, res) => {
  try {
    const {
      board,
      class: className,
      subject,
      medium,
      academicYear,
      courseCode,
      description,
      learningObjectives,
      contentModules,
      assessmentCriteria,
      referenceMaterials,
      attachments,
      status,
    } = req.body;

    const newSyllabus = await Syllabus.create({
      board,
      class: className,
      subject,
      medium,
      academicYear,
      courseCode,
      description,
      learningObjectives,
      contentModules,
      assessmentCriteria,
      referenceMaterials,
      attachments,
      status: status || 'draft',
    });

    res.status(201).json({
      message: 'Syllabus created successfully',
      syllabus: newSyllabus,
    });
  } catch (error) {
    console.error('Error creating syllabus:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


export const getSyllabus = async(req,res) => {
  try {
    const syllabus = await Syllabus.findAll();
    res.json(syllabus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}



// controller/syllabusController.js
export const getSyllabusList = async (req, res) => {
  try {
    const {
      board,
      class: className,
      stream,
      academicYear,
      subject,
      status,
      search,
      page = 1,
      limit = 6,
    } = req.query;

    const whereClause = {};

    if (board) whereClause.board = board;
    if (className) whereClause.class = className;
    if (stream) whereClause.stream = stream;
    if (academicYear) whereClause.academicYear = academicYear;
    if (subject) whereClause.subject = subject;
    if (status && status !== 'All') whereClause.status = status;
    if (search) {
      whereClause.subject = {
        [Op.iLike]: `%${search}%`,
      };
    }

    const offset = (page - 1) * limit;

    const { count, rows } = await Syllabus.findAndCountAll({
      where: whereClause,
      offset,
      limit: parseInt(limit),
      order: [['updatedAt', 'DESC']],
    });

    res.status(200).json({
      total: count,
      page: parseInt(page),
      totalPages: Math.ceil(count / limit),
      syllabi: rows,
    });
  } catch (error) {
    console.error('Error fetching syllabus list:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
