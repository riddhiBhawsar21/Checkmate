/**
 * @swagger
 * components:
 *   schemas:
 *     AnswerPaper:
 *       type: object
 *       required:
 *         - studentName
 *         - studentId
 *         - class
 *         - subject
 *         - examType
 *         - year
 *         - totalMarks
 *         - duration
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         studentName:
 *           type: string
 *           description: Student's full name
 *         studentId:
 *           type: string
 *           description: Student's unique ID
 *         class:
 *           type: string
 *           description: Class ID or name
 *         subject:
 *           type: string
 *           description: Subject name
 *         examType:
 *           type: string
 *           enum: [Final Exam, Mid Term, Quiz, Assignment, Test, Unit Test, Half Yearly, Annual]
 *           description: Type of examination
 *         year:
 *           type: integer
 *           description: Academic year
 *         totalMarks:
 *           type: integer
 *           description: Total marks for the paper
 *         duration:
 *           type: string
 *           description: Duration of the exam
 *         pdfUrl:
 *           type: string
 *           description: URL to the uploaded PDF file
 *         fileName:
 *           type: string
 *           description: Original filename
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Last update timestamp
 */

/**
 * @swagger
 * /api/answer-papers:
 *   post:
 *     summary: Upload a new answer paper
 *     tags: [AnswerPaper]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - studentName
 *               - studentId
 *               - class
 *               - subject
 *               - examType
 *               - year
 *               - totalMarks
 *               - duration
 *               - file
 *             properties:
 *               studentName:
 *                 type: string
 *                 example: "John Doe"
 *               studentId:
 *                 type: string
 *                 example: "STU001"
 *               class:
 *                 type: string
 *                 example: "605c72b5f8d7f3a3d8e8b5d6"
 *               subject:
 *                 type: string
 *                 example: "Mathematics"
 *               examType:
 *                 type: string
 *                 example: "Final Exam"
 *               year:
 *                 type: integer
 *                 example: 2026
 *               totalMarks:
 *                 type: integer
 *                 example: 100
 *               duration:
 *                 type: string
 *                 example: "2 hours"
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: PDF/DOC/DOCX file (max 10MB)
 *     responses:
 *       201:
 *         description: Answer paper uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/AnswerPaper'
 *       400:
 *         description: Bad request - missing required fields or invalid file
 *       401:
 *         description: Unauthorized - invalid or missing token
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/answer-papers:
 *   get:
 *     summary: Get all answer papers with pagination and filtering
 *     tags: [AnswerPaper]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: class
 *         schema:
 *           type: string
 *         description: Filter by class ID
 *       - in: query
 *         name: subject
 *         schema:
 *           type: string
 *         description: Filter by subject
 *       - in: query
 *         name: examType
 *         schema:
 *           type: string
 *         description: Filter by exam type
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *         description: Filter by year
 *     responses:
 *       200:
 *         description: Answer papers retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/AnswerPaper'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     currentPage:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     totalItems:
 *                       type: integer
 *                     itemsPerPage:
 *                       type: integer
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/answer-papers/{id}:
 *   put:
 *     summary: Update an existing answer paper
 *     tags: [AnswerPaper]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Answer paper ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               studentName:
 *                 type: string
 *                 example: "John Doe"
 *               studentId:
 *                 type: string
 *                 example: "STU001"
 *               class:
 *                 type: string
 *                 example: "605c72b5f8d7f3a3d8e8b5d6"
 *               subject:
 *                 type: string
 *                 example: "Mathematics"
 *               examType:
 *                 type: string
 *                 example: "Final Exam"
 *               year:
 *                 type: integer
 *                 example: 2026
 *               totalMarks:
 *                 type: integer
 *                 example: 100
 *               duration:
 *                 type: string
 *                 example: "2 hours"
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Optional new PDF/DOC/DOCX file
 *     responses:
 *       200:
 *         description: Answer paper updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/AnswerPaper'
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Answer paper not found
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/answer-papers/{id}:
 *   delete:
 *     summary: Delete an answer paper
 *     tags: [AnswerPaper]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Answer paper ID
 *     responses:
 *       200:
 *         description: Answer paper deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Answer paper not found
 *       500:
 *         description: Internal server error
 */

import express from 'express';
import multer from 'multer';
import path from 'path';
import { body, param, query } from 'express-validator';
import { createAnswerPaper, getAnswerPaper, updateAnswerPaper, deleteAnswerPaper } from '../Controller/AnswerPaper/index.js';
import { protect } from '../Middleware/authmiddleware.js';

const router = express.Router();
// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'answer-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  // Accept PDF, DOC, DOCX files only
  const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF, DOC, and DOCX files are allowed'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// Validation middleware
const validateCreateAnswerPaper = [
  body('studentName').notEmpty().withMessage('Student name is required'),
  body('studentId').notEmpty().withMessage('Student ID is required'),
  body('class').notEmpty().withMessage('Class is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('examType').notEmpty().withMessage('Exam type is required'),
  body('year').isInt({ min: 2020, max: 2030 }).withMessage('Year must be between 2020 and 2030'),
  body('totalMarks').isInt({ min: 1 }).withMessage('Total marks must be a positive number'),
  body('duration').notEmpty().withMessage('Duration is required')
];

const validateUpdateAnswerPaper = [
  param('id').isMongoId().withMessage('Invalid answer paper ID'),
  body('studentName').optional().notEmpty().withMessage('Student name cannot be empty'),
  body('studentId').optional().notEmpty().withMessage('Student ID cannot be empty'),
  body('class').optional().notEmpty().withMessage('Class cannot be empty'),
  body('subject').optional().notEmpty().withMessage('Subject cannot be empty'),
  body('examType').optional().notEmpty().withMessage('Exam type cannot be empty'),
  body('year').optional().isInt({ min: 2020, max: 2030 }).withMessage('Year must be between 2020 and 2030'),
  body('totalMarks').optional().isInt({ min: 1 }).withMessage('Total marks must be a positive number'),
  body('duration').optional().notEmpty().withMessage('Duration cannot be empty')
];

const validateGetAnswerPapers = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('class').optional().isMongoId().withMessage('Invalid class ID'),
  query('subject').optional().notEmpty().withMessage('Subject cannot be empty'),
  query('examType').optional().notEmpty().withMessage('Exam type cannot be empty'),
  query('year').optional().isInt({ min: 2020, max: 2030 }).withMessage('Year must be between 2020 and 2030')
];

const validateDeleteAnswerPaper = [
  param('id').isMongoId().withMessage('Invalid answer paper ID')
];

// Routes
router.post('/', upload.single('file'), validateCreateAnswerPaper, createAnswerPaper);
router.get('/', validateGetAnswerPapers, getAnswerPaper);
router.put('/:id', upload.single('file'), validateUpdateAnswerPaper, updateAnswerPaper);
router.delete('/:id', validateDeleteAnswerPaper, deleteAnswerPaper);

export default router;
