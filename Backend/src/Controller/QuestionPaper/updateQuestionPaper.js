import QuestionPaper from "../../Model/questionPaper.model.js";
import Class from "../../Model/classModel.js";

export const updateQuestionPaper = async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      class: classId, 
      subject, 
      examType, 
      year, 
      totalMarks, 
      duration 
    } = req.body;

    // 1. Find existing question paper
    const existingPaper = await QuestionPaper.findById(id);
    if (!existingPaper) {
      return res.status(404).json({ message: "Question paper not found" });
    }

    // 2. Check authorization (only uploader can update)
    if (existingPaper.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this question paper" });
    }

    // 3. Validate class if provided
    let finalClassId = existingPaper.class;
    if (classId) {
      const selectedClass = await Class.findById(classId);
      if (!selectedClass) {
        return res.status(400).json({ message: "Invalid class" });
      }

      // 4. Validate subject if provided
      if (subject && !selectedClass.subjects.includes(subject)) {
        return res.status(400).json({
          message: "Invalid subject for selected class",
        });
      }

      finalClassId = classId;
    }

    // 5. Convert exam type format
    let finalExamType = existingPaper.examType;
    if (examType) {
      finalExamType = examType.toLowerCase().replace(" ", "-");
    }

    // 6. Handle file update if new file is provided
    let pdfUrl = existingPaper.pdfUrl;
    if (req.file) {
      pdfUrl = `/uploads/${req.file.filename}`;
    }

    // 7. Update question paper
    const updatedPaper = await QuestionPaper.findByIdAndUpdate(
      id,
      {
        class: finalClassId,
        subject: subject || existingPaper.subject,
        examType: finalExamType,
        year: year ? parseInt(year) : existingPaper.year,
        totalMarks: totalMarks ? parseInt(totalMarks) : existingPaper.totalMarks,
        duration: duration || existingPaper.duration,
        pdfUrl,
      },
      { new: true, runValidators: true }
    ).populate('class', 'name')
     .populate('uploadedBy', 'name email');

    res.status(200).json({
      message: "Question paper updated successfully",
      data: updatedPaper,
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};
