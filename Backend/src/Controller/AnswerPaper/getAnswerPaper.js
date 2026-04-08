import AnswerPaper from '../../Model/AnswerPaper.js';

const getAnswerPapers = async (req, res) => {
  try {
    const { page = 1, limit = 10, class: className, subject, examType, year } = req.query;
    
    // Build filter object
    const filter = {};
    if (className) filter.class = className;
    if (subject) filter.subject = subject;
    if (examType) filter.examType = examType;
    if (year) filter.year = year;

    const answerPapers = await AnswerPaper.find(filter)
      .populate('class', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await AnswerPaper.countDocuments(filter);

    res.status(200).json({
      message: 'Answer papers retrieved successfully',
      data: answerPapers,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit
      }
    });
  } catch (error) {
    console.error('Error fetching answer papers:', error);
    res.status(500).json({ 
      message: 'Failed to fetch answer papers',
      error: error.message 
    });
  }
};

export default getAnswerPapers;
