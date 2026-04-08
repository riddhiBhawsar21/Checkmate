import Syllabus from "../../Model/SyllabusModel.js";

export const deleteSyllabus = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Find and validate syllabus
    const syllabus = await Syllabus.findById(id);
    if (!syllabus) {
      return res.status(404).json({ message: "Syllabus not found" });
    }

    // 2. Check if user has permission (optional: only uploader or admin can delete)
    if (syllabus.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this syllabus" });
    }

    // 3. Delete the syllabus
    await Syllabus.findByIdAndDelete(id);

    res.status(200).json({
      message: "Syllabus deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
