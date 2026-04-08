import QuestionPaper from "../../Model/questionPaper.model.js";

export const deleteQuestionPaper = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Find and validate question paper
    const questionPaper = await QuestionPaper.findById(id);
    if (!questionPaper) {
      return res.status(404).json({ message: "Question paper not found" });
    }

    // 2. Check if user has permission (only uploader can delete)
    if (questionPaper.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this question paper" });
    }

    // 3. Delete the question paper
    await QuestionPaper.findByIdAndDelete(id);

    res.status(200).json({
      message: "Question paper deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
