import express from "express";
import {
  createQuestionPaper,
  getQuestionPaper,
  deleteQuestionPaper,
  updateQuestionPaper,
} from "../Controller/QuestionPaper/index.js";
import { protect } from "../Middleware/authmiddleware.js";
import upload from "../Middleware/upload.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: QuestionPaper
 *   description: Question Paper APIs
 */

/**
 * @swagger
 * /api/question-paper:
 *   post:
 *     summary: Upload question paper PDF
 *     tags: [QuestionPaper]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - class
 *               - subject
 *               - examType
 *               - year
 *               - totalMarks
 *               - duration
 *               - file
 *             properties:
 *               class:
 *                 type: string
 *               subject:
 *                 type: string
 *               examType:
 *                 type: string
 *                 enum: [midterm, final, unit-test, preboard, other]
 *               year:
 *                 type: number
 *               totalMarks:
 *                 type: number
 *               duration:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Question paper uploaded successfully
 */
router.post(
  "/",
  protect,
  upload.single("file"),
  createQuestionPaper
);

/**
 * @swagger
 * /api/question-paper:
 *   get:
 *     summary: Get question papers list
 *     tags: [QuestionPaper]
 *     parameters:
 *       - in: query
 *         name: class
 *         schema:
 *           type: string
 *       - in: query
 *         name: subject
 *         schema:
 *           type: string
 *       - in: query
 *         name: examType
 *         schema:
 *           type: string
 *       - in: query
 *         name: year
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: List of question papers
 */
router.get("/", getQuestionPaper);

/**
 * @swagger
 * /api/question-paper/{id}:
 *   delete:
 *     summary: Delete question paper
 *     tags: [QuestionPaper]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Question Paper ID
 *     responses:
 *       200:
 *         description: Question paper deleted successfully
 *       404:
 *         description: Question paper not found
 *       403:
 *         description: Not authorized to delete this question paper
 */
router.delete("/:id", protect, deleteQuestionPaper);

/**
 * @swagger
 * /api/question-paper/{id}:
 *   put:
 *     summary: Update question paper
 *     tags: [QuestionPaper]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Question Paper ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               class:
 *                 type: string
 *               subject:
 *                 type: string
 *               examType:
 *                 type: string
 *                 enum: [midterm, final, unit-test, preboard, other]
 *               year:
 *                 type: number
 *               totalMarks:
 *                 type: number
 *               duration:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Question paper updated successfully
 *       404:
 *         description: Question paper not found
 *       403:
 *         description: Not authorized to update this question paper
 */
router.put("/:id", protect, upload.single("file"), updateQuestionPaper);

export default router;
