import fs from "fs";
import { getAIReview, getSectionWiseReview, getSkillGapsAndVideos, getAchievementSuggestions } from "../utils/openai.js";
import { extractTextFromPDF } from "../utils/pdfUtils.js";
import Resume from "../models/resumeModel.js";

// ✅ NEW: Section-wise analysis with Job Description
export const analyzeResumeWithJD = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No resume file uploaded" });
    }
    if (!req.body.jdText) {
      return res.status(400).json({ message: "Job description required" });
    }

    const filepath = req.file.path;
    const jdText = req.body.jdText;

    // Extract resume text
    const resumeText = await extractTextFromPDF(filepath);
    console.log("📄 Resume Text Length:", resumeText?.length || 0);

    if (!resumeText || resumeText.trim() === "") {
      return res.status(400).json({
        message: "❌ Resume text extraction failed. Try another PDF.",
      });
    }

    // 🔥 Section-wise AI analysis + NEW gaps/videos/achievements
    const aiFeedback = await getSectionWiseReview(resumeText, jdText);
    
    // NEW: Skill gaps, videos, achievements
    const skillGapsVideos = await getSkillGapsAndVideos(resumeText, jdText);
    const achievements = await getAchievementSuggestions(jdText);
    
    console.log("🤖 Analysis + Gaps:", JSON.stringify({aiFeedback, skillGapsVideos, achievements}, null, 2));

    const resumeUrl = `${req.protocol}://${req.get("host")}/${filepath.replace(/\\/g, "/")}`;

    // Save to DB
    const newResumeEntry = new Resume({
      originalText: resumeText,
      jdText: jdText,
      aiFeedback: aiFeedback,
      skillGaps: skillGapsVideos.skillGaps,
      prepVideos: skillGapsVideos.skillGaps.map(g => g.video),
      achievements: achievements.achievements,
      originalFileName: req.file.originalname,
      user: req.user._id,
    });
    await newResumeEntry.save();

    res.status(200).json({
      resumeText,
      aiFeedback,
      skillGapsVideos,
      achievements,
      resumeUrl,
    });

  } catch (error) {
    console.error("❌ Analyze with JD failed:", error);
    res.status(500).json({ message: "Failed to analyze resume vs JD" });
  }
};

// ✅ OLD: Basic analysis (compatibility)
export const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filepath = req.file.path;

    const resumeText = await extractTextFromPDF(filepath);
    console.log("📄 Resume Text:\n", resumeText);

    if (!resumeText || resumeText.trim() === "") {
      return res.status(400).json({
        message: "❌ Resume text extraction failed. Try another PDF.",
      });
    }

    const aiFeedback = await getAIReview(resumeText);
    console.log("🤖 AI Feedback:\n", aiFeedback);

    const resumeUrl = `${req.protocol}://${req.get("host")}/${filepath.replace(/\\/g, "/")}`;

    const newResumeEntry = new Resume({
      originalText: resumeText,
      aiFeedback: aiFeedback,
      originalFileName: req.file.originalname,
      user: req.user._id,
    });

    await newResumeEntry.save();

    res.status(200).json({
      resumeText,
      aiFeedback,
      resumeUrl,
    });

  } catch (error) {
    console.error("❌ Resume analysis failed:", error);
    res.status(500).json({
      message: "❌ Failed to analyze resume",
    });
  }
};

