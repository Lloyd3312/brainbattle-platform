require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const OpenAI = require("openai");

const app = express();

// =======================
// Middleware
// =======================

// Enable CORS so frontend can call backend
app.use(
  cors({
    origin: [
      "https://super-duper-adventure-v6wg5rjxrx9jcw5jw-3000.app.github.dev"
    ],
    methods: ["GET", "POST"],
    credentials: true,
  })
);



// Allow backend to accept JSON
app.use(express.json());

// =======================
// MongoDB Connection (Optional for now)
// =======================

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error("MongoDB Error:", err));
}

// =======================
// OpenAI Setup
// =======================

let openai;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// =======================
// Test Route
// =======================

app.get("/", (req, res) => {
  res.send("BrainBattle Backend Running 🚀");
});

// =======================
// AI Question Route
// =======================

app.post("/generate-question", async (req, res) => {
  const { age, level, subject } = req.body;

  if (!openai) {
    return res.status(500).json({
      error: "OpenAI key not configured"
    });
  }

  try {
    const prompt = `
Generate 1 ${subject} question for age ${age}, difficulty ${level}.
Provide 4 multiple choice answers and clearly indicate the correct answer.
Return JSON format only.
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    res.json(response.choices[0].message.content);

  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "AI generation failed" });
  }
});

// =======================
// Start Server
// =======================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🔥`);
});
