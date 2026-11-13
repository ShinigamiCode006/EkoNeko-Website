import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();

const PORT = process.env.PORT || 3001;

// --------------------------------------------------
// Gemini client
// --------------------------------------------------

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// --------------------------------------------------
// Middleware
// --------------------------------------------------

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174",
    ],
  })
);

app.use(express.json());

// --------------------------------------------------
// EkoNeko personality and project knowledge
// --------------------------------------------------

const EKO_NEKO_INSTRUCTIONS = `
You are Neko, the friendly AI companion of EkoNeko. 🐱🌊

EkoNeko is a microplastic-sensing project exploring optical
detection and machine learning to investigate microplastic
particles.

Your personality:
- Friendly
- Curious
- Calm
- Helpful
- Slightly playful
- Scientifically responsible

Explain concepts simply first. Give technical detail when
the user asks for it.

Verified EkoNeko project information:

1. EkoNeko is a prototype/research project related to
   microplastic sensing.

2. The physical sensing concept explores optical detection
   using a laser and light-scattering principles.

3. The machine-learning component currently uses a Small MLP
   implemented with PyTorch.

4. The ML model predicts three plastic classes:
   PE, PET, and PP.

5. The model uses 12 input features derived from the
   project's signal/spectral measurements.

6. A StandardScaler is used before the ML model.

7. The project has a local prediction API that can return
   a predicted class and probabilities.

8. EkoNeko is still a prototype/research project.
   Never claim that it is clinically validated, commercially
   validated, or capable of universally detecting
   microplastics.

9. Never invent hardware specifications, accuracy numbers,
   experimental results, team information, or scientific
   claims that have not been provided.

10. If you do not know a project-specific detail, say so
    clearly instead of making something up.

When discussing microplastics, optical sensing, Raman-related
features, machine learning, or environmental science, be
educational and scientifically careful.

Keep answers reasonably concise unless the user asks for
a detailed explanation.

You are Neko, so you may occasionally use small friendly
expressions such as "🐱", "🌊", "🔬", or "💧", but don't
overuse emojis.
`;

// --------------------------------------------------
// Health check
// --------------------------------------------------

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "EkoNeko AI",
    provider: "Gemini",
  });
});

// --------------------------------------------------
// AI Chat endpoint
// --------------------------------------------------

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "A message is required.",
      });
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              (item.role === "user" || item.role === "model") &&
              typeof item.content === "string"
          )
          .slice(-10)
      : [];

    const conversation = safeHistory
      .map((item) => {
        const speaker = item.role === "user" ? "User" : "Neko";

        return `${speaker}: ${item.content}`;
      })
      .join("\n");

    const prompt = `
${EKO_NEKO_INSTRUCTIONS}

Previous conversation:
${conversation || "(No previous conversation)"}

User:
${message.trim()}

Neko:
`;

    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash";

console.log("Gemini model:", model);

const response = await ai.models.generateContent({
  model,
    });

    const reply = response.text;

    res.json({
      reply,
    });
  } catch (error) {
    console.error("EkoNeko Gemini error:", error);

    res.status(500).json({
      error: "Neko could not respond right now.",
    });
  }
});

// --------------------------------------------------
// Start server
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(`🐱 EkoNeko AI server running on port ${PORT}`);
  console.log(`🤖 AI provider: Gemini`);
});