import express from "express";
import multer from "multer";
import { extractText } from "../services/parser.js";
import { analyzeDocument } from "../services/analyzer.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const text = await extractText(req.file.path);
    const result = await analyzeDocument(text);
    res.json({ success: true, data: result });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Processing failed" });
  }
});

export default router;
