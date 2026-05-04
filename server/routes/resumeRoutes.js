import express from "express";
import multer from "multer";
import { analyzeResume, analyzeResumeWithJD } from "../controllers/resumeController.js";

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: function (req, res, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// POST /api/resume/upload (old - basic analysis)
router.post("/upload", upload.single("resume"), analyzeResume);

// ✅ NEW: POST /api/resume/analyze (section-wise vs JD)
router.post("/analyze", upload.single("resume"), analyzeResumeWithJD);

export default router;

