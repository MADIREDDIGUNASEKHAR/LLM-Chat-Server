import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const { OPENROUTER_API_KEY, MODEL = "meta-llama/llama-3.1-8b-instruct", PORT = 3000 } = process.env;

if (!OPENROUTER_API_KEY) {
  console.error("OPENROUTER_API_KEY is missing. Copy .env.example to .env and add your key.");
  process.exit(1);
}

const app = express();
app.use(express.json());
app.use(cors());

// Test route
app.get("/", (req, res) => {
  res.send("LLM Server is running.");
});

// Chat route
app.post("/chat", async (req, res) => {
  const message = req.body?.chat;
  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "'chat' must be a non-empty string." });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "user", content: message }]
      })
    });

    const data = await response.json();
    const output = data?.choices?.[0]?.message?.content;

    if (!response.ok || !output) {
      console.error("OpenRouter error:", response.status, data?.error?.message);
      return res.status(502).json({ error: "The model did not return a response." });
    }

    res.json({ response: output });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Internal server error." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
