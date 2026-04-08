import mongoose from 'mongoose';

const answerPaperSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
    trim: true
  },
  studentId: {
    type: String,
    required: true,
    trim: true
  },
  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  examType: {
    type: String,
    required: true,
    enum: ['Final Exam', 'Mid Term', 'Quiz', 'Assignment', 'Test', 'Unit Test', 'Half Yearly', 'Annual']
  },
  year: {
    type: Number,
    required: true
  },
  totalMarks: {
    type: Number,
    required: true,
    min: 1
  },
  duration: {
    type: String,
    required: true
  },
  pdfUrl: {
    type: String,
    required: false
  },
  fileName: {
    type: String,
    required: false
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isChecked: {
    type: Boolean,
    default: false
  },
  checkedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  checkedAt: {
    type: Date
  },
  marksObtained: {
    type: Number,
    min: 0
  },
  remarks: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for better query performance
answerPaperSchema.index({ studentId: 1 });
answerPaperSchema.index({ class: 1 });
answerPaperSchema.index({ subject: 1 });
answerPaperSchema.index({ examType: 1 });
answerPaperSchema.index({ year: 1 });
answerPaperSchema.index({ createdAt: -1 });

export default mongoose.model('AnswerPaper', answerPaperSchema);
