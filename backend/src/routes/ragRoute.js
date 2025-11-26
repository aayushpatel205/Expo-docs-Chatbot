import express from 'express';
import { ragFlow } from '../ragFlow.js';

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: "Missing 'question'" });

    const answer = await ragFlow.run(question);
    res.json({ success: true, question, answer });
  } catch (err) {
    console.error("RAG Flow Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;