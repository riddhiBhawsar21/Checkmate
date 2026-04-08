import QuestionPaper from "../../Model/questionPaper.model.js";

export const getQuestionPaper = async (req, res) => {
  try {
    const { class: className, subject, examType, year } = req.query;

    // Build filter object
    const filter = {};
    if (className) filter.class = className;
    if (subject) filter.subject = subject;
    if (examType) filter.examType = examType;
    if (year) filter.year = parseInt(year);

    // Fetch question papers with populated user info
    const questionPapers = await QuestionPaper.find(filter)
      .populate('uploadedBy', 'name email')
      .populate('class', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Question papers retrieved successfully",
      data: questionPapers,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
