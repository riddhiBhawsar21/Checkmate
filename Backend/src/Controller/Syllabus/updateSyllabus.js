import Syllabus from "../../Model/SyllabusModel.js";
import Class from "../../Model/classModel.js";

export const updateSyllabus = async (req, res) => {
  try {
    const { id } = req.params;
    const { class: classId, subject, title } = req.body;

    // 1. Find existing syllabus
    const existingSyllabus = await Syllabus.findById(id);
    if (!existingSyllabus) {
      return res.status(404).json({ message: "Syllabus not found" });
    }

    // 2. Check authorization (only uploader can update)
    if (existingSyllabus.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this syllabus" });
    }

    // 3. Validate class if provided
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
    }

    // 5. Handle file update if new file is provided
    let pdfUrl = existingSyllabus.pdfUrl;
    if (req.file) {
      pdfUrl = `/uploads/${req.file.filename}`;
    }

    // 6. Update syllabus
    const updatedSyllabus = await Syllabus.findByIdAndUpdate(
      id,
      {
        class: classId || existingSyllabus.class,
        subject: subject || existingSyllabus.subject,
        title: title !== undefined ? title : existingSyllabus.title,
        pdfUrl,
      },
      { new: true, runValidators: true }
    ).populate('class', 'name');

    res.status(200).json({
      message: "Syllabus updated successfully",
      data: updatedSyllabus,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
