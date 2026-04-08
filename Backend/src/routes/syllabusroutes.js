import express from "express";
import {
  createSyllabus,
  getSyllabus,
  deleteSyllabus,
  updateSyllabus,
} from "../Controller/Syllabus/index.js";
import { protect } from "../Middleware/authmiddleware.js"; // 
import upload from "../Middleware/upload.js"; //  use this for file upload

import { createSyllabusValidation } from "../Validation/syllabusvalidation.js";

const router = express.Router();

// Multer config

/**
 * @swagger
 * tags:
 *   name: Syllabus
 *   description: Syllabus APIs
 */

/**
 * @swagger
 * /api/syllabus:
 *   post:
 *     summary: Upload syllabus PDF
 *     tags: [Syllabus]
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
 *               - file
 *             properties:
 *               class:
 *                 type: string
 *               subject:
 *                 type: string
 *               title:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Syllabus uploaded successfully
 */
router.post(
  "/",
  protect,
  upload.single("file"),
  createSyllabusValidation,
  createSyllabus
);

/**
 * @swagger
 * /api/syllabus:
 *   get:
 *     summary: Get syllabus list
 *     tags: [Syllabus]
 *     parameters:
 *       - in: query
 *         name: classId
 *         schema:
 *           type: string
 *       - in: query
 *         name: subject
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of syllabus
 */
router.get("/", getSyllabus);

/**
 * @swagger
 * /api/syllabus/{id}:
 *   delete:
 *     summary: Delete syllabus
 *     tags: [Syllabus]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Syllabus ID
 *     responses:
 *       200:
 *         description: Syllabus deleted successfully
 *       404:
 *         description: Syllabus not found
 *       403:
 *         description: Not authorized to delete this syllabus
 */
router.delete("/:id", protect, deleteSyllabus);

/**
 * @swagger
 * /api/syllabus/{id}:
 *   put:
 *     summary: Update syllabus
 *     tags: [Syllabus]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Syllabus ID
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
 *               title:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Syllabus updated successfully
 *       404:
 *         description: Syllabus not found
 *       403:
 *         description: Not authorized to update this syllabus
 */
router.put("/:id", protect, upload.single("file"), updateSyllabus);

export default router;