import AnswerPaper from '../../Model/AnswerPaper.js';
import Class from '../../Model/classModel.js';
import fs from 'fs';
import path from 'path';

const createAnswerPaper = async (req, res) => {
  try {
    const { studentName, studentId, class: className, subject, examType, year, totalMarks, duration } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'Answer sheet file is required' });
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

    // Create new answer paper
    const answerPaperData = {
      studentName,
      studentId,
      class: classId,
      subject,
      examType,
      year,
      totalMarks,
      duration,
      pdfUrl: `/uploads/${req.file.filename}`,
      fileName: req.file.originalname
    };

    // Only add uploadedBy if there's a valid user
    if (req.user && req.user.id) {
      answerPaperData.uploadedBy = req.user.id;
    }

    const answerPaper = new AnswerPaper(answerPaperData);

    await answerPaper.save();

    res.status(201).json({
      message: 'Answer paper uploaded successfully',
      data: answerPaper
    });
  } catch (error) {
    console.error('Error creating answer paper:', error);
    res.status(500).json({ 
      message: 'Failed to upload answer paper',
      error: error.message 
    });
  }
};

export default createAnswerPaper;
