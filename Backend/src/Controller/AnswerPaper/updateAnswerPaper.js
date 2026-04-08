import AnswerPaper from '../../Model/AnswerPaper.js';
import Class from '../../Model/classModel.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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

    // Handle both string class names and ObjectIds
    let classId = className;
    
    if (typeof className === 'string' && className.match(/^[0-9a-fA-F]{24}$/)) {
      // It's already an ObjectId, use as is
      classId = className;
    } else {
      // It's a string class name, try to find by name
      try {
        const classDoc = await Class.findOne({ name: className });
        if (classDoc) {
          classId = classDoc._id;
        }
      } catch (error) {
        console.log('Class lookup failed, using string value:', error.message);
      }
    }

    // Update answer paper
    const updateData = {
      studentName,
      studentId,
      class: classId,
      subject,
      examType,
      year,
      totalMarks,
      duration,
      updatedAt: new Date()
    };

    // Only add uploadedBy if there's a valid user and it's not already set
    if (req.user && req.user.id && !answerPaper.uploadedBy) {
      updateData.uploadedBy = req.user.id;
    }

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
