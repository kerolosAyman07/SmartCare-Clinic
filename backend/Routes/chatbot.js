import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: `You are a helpful medical assistant. Help users find doctors and book appointments. Answer briefly and clearly.
            `,
          },
          {
            role: "user",
            content: message,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.status(200).json({
      reply: response.data.choices[0].message.content,
    });

  } catch (err) {
    console.error("GROQ ERROR:", err.response?.data || err.message);
    res.status(500).json({
      message: err.message,
    });
  }
});

export default router;