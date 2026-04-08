import AnswerPaper from '../../Model/AnswerPaper.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const deleteAnswerPaper = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the answer paper
    const answerPaper = await AnswerPaper.findById(id);
    if (!answerPaper) {
      return res.status(404).json({ message: 'Answer paper not found' });
    }

    // Delete the file from uploads folder
    if (answerPaper.pdfUrl) {
      const filePath = path.join(__dirname, '../../../uploads', path.basename(answerPaper.pdfUrl));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete from database
    await AnswerPaper.findByIdAndDelete(id);

    res.status(200).json({
      message: 'Answer paper deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting answer paper:', error);
    res.status(500).json({ 
      message: 'Failed to delete answer paper',
      error: error.message 
    });
  }
};

export default deleteAnswerPaper;
