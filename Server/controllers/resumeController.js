import { extractResumeText } from "../services/resumeService.js";
import { analyzeResumeWithAI } from "../services/aiService.js";
export const uploadResume = async (req, res) => {
  try {
    console.log("STEP 1: File received");

    const filePath = req.file.path;

    const text = await extractResumeText(filePath);
    console.log("STEP 2: Text extracted");

    const analysis = await analyzeResumeWithAI(text);
    console.log("STEP 3: AI response received");

    res.json({
      message: "Resume analyzed",
      analysis,
    });
  } catch (err) {
    console.error("ERROR:", err);
    res.status(500).json({ error: "Error processing resume" });
  }
};
