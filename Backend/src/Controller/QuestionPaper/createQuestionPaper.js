import QuestionPaper from "../../Model/questionPaper.model.js";
import Class from "../../Model/classModel.js";

export const createQuestionPaper = async (req, res) => {
  try {
    const { 
      class: classId, 
      subject, 
      examType, 
      year, 
      totalMarks, 
      duration 
    } = req.body;

    // 1. Validate class
    const selectedClass = await Class.findById(classId);
    if (!selectedClass) {
      return res.status(400).json({ message: "Invalid class" });
    }

    // 2. Validate subject
    if (!selectedClass.subjects.includes(subject)) {
      return res.status(400).json({
        message: "Invalid subject for selected class",
      });
    }

    // 3. Check file
    if (!req.file) {
      return res.status(400).json({ message: "PDF file is required" });
    }

    // 4. Create file URL
    const pdfUrl = `/uploads/${req.file.filename}`;

    // 5. Save to DB
    const questionPaper = await QuestionPaper.create({
      class: classId,
      subject,
      examType,
      year,
      totalMarks,
      duration,
      pdfUrl,
      uploadedBy: req.user._id, // assuming auth middleware
    });

    // Populate class data for response
    const populatedPaper = await QuestionPaper.findById(questionPaper._id)
      .populate('class', 'name')
      .populate('uploadedBy', 'name email');

    res.status(201).json({
      message: "Question paper uploaded successfully",
      data: populatedPaper,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
