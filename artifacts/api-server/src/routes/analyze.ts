import { Router, type IRouter } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { extractTextFromPdf } from "../services/pdfParser.js";
import { analyzeResume } from "../services/aiAnalyzer.js";
import { sendReportEmail } from "../services/emailSender.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.resolve(__dirname, "../../uploads");

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `resume-${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed."));
    }
  },
});

const router: IRouter = Router();

router.post("/analyze", upload.single("file"), async (req, res) => {
  const filePath = req.file?.path;

  try {
    if (!req.file || !filePath) {
      res.status(400).json({ error: "Please upload a PDF resume file." });
      return;
    }

    const { role, email } = req.body as { role?: string; email?: string };

    if (!email || !email.trim()) {
      res.status(400).json({ error: "Email address is required." });
      return;
    }

    const resumeText = await extractTextFromPdf(filePath);
    const analysis = await analyzeResume(resumeText, role);

    let emailSent = false;
    let emailError: string | undefined;

    try {
      await sendReportEmail(email.trim(), analysis);
      emailSent = true;
    } catch (err) {
      req.log.warn({ err }, "Email sending failed");
      emailError = "Report email could not be sent. Your results are shown below.";
    }

    res.json({ ...analysis, email_sent: emailSent, ...(emailError ? { email_error: emailError } : {}) });
  } catch (err) {
    req.log.error({ err }, "Resume analysis failed");
    const message = (err as Error).message || "Analysis failed. Please try again.";
    res.status(500).json({ error: message });
  } finally {
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
});

export default router;
