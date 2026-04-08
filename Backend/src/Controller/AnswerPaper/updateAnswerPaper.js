import AnswerPaper from '../../Model/AnswerPaper.js';
import fs from 'fs';
import path from 'path';

const updateAnswerPaper = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentName, studentId, class: className, subject, examType, year, totalMarks, duration } = req.body;

    // Find the existing answer paper
    const answerPaper = await AnswerPaper.findById(id);
    if (!answerPaper) {
      return res.status(404).json({ message: 'Answer paper not found' });
    }

    // Delete old file if a new one is uploaded
    if (req.file && answerPaper.pdfUrl) {
      const oldFilePath = path.join(__dirname, '../../../uploads', path.basename(answerPaper.pdfUrl));
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }

    // Update answer paper
    const updateData = {
      studentName,
      studentId,
      class: className,
      subject,
      examType,
      year,
      totalMarks,
      duration,
      updatedAt: new Date()
    };

    if (req.file) {
      updateData.pdfUrl = `/uploads/${req.file.filename}`;
      updateData.fileName = req.file.originalname;
    }

    const updatedAnswerPaper = await AnswerPaper.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('class', 'name');

    res.status(200).json({
      message: 'Answer paper updated successfully',
      data: updatedAnswerPaper
    });
  } catch (error) {
    console.error('Error updating answer paper:', error);
    res.status(500).json({ 
      message: 'Failed to update answer paper',
      error: error.message 
    });
  }
};

export default updateAnswerPaper;
