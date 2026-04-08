import QuestionPaper from "../../Model/questionPaper.model.js";

export const deleteQuestionPaper = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Find and validate question paper
    const questionPaper = await QuestionPaper.findById(id);
    if (!questionPaper) {
      return res.status(404).json({ message: "Question paper not found" });
    }

    // 2. User is authenticated via middleware, proceed with deletion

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
