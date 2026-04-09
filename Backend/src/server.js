import dotenv from "dotenv";
dotenv.config();

// import dns from 'node:dns/promises';
// Set DNS servers before any other imports or connection logic
// dns.setServers(['1.1.1.1', '8.8.8.8']);

import express from "express";
import userRoutes from "./routes/userroute.js";
import syllabusRoutes from "./routes/syllabusroutes.js";
import questionPaperRoutes from "./routes/questionPaperRoutes.js";
import answerPaperRoutes from "./routes/answerPaper.js";
import { errorHandler } from "./Middleware/errorMiddleware.js";
import cors from "cors";
import { swaggerUi, swaggerSpec } from "./Config/swegger.js";
import connectDB from "./Config/db.js";
import classRoutes from "./routes/classroutes.js";

const app = express();
connectDB();
// Middleware to read JSON
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173', 'http://localhost:5174'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Custom CSP header to allow Swagger DevTools
app.use((req, res, next) => {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; img-src 'self' data: https:; connect-src 'self' ws: wss: https://cdn.jsdelivr.net http://localhost:5000 http://127.0.0.1:5000; font-src 'self' https://cdn.jsdelivr.net;"
  );
  next();
});

app.use("/api/users", userRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/uploads", express.static("uploads"));
app.use("/api/syllabus", syllabusRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/question-paper", questionPaperRoutes);
app.use("/api/answer-papers", answerPaperRoutes);
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
  console.log(`Swagger Docs: http://localhost:${PORT}/api-docs`);
});

app.use(errorHandler);

process.on("unhandledRejection", (err) => {
  console.error(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});