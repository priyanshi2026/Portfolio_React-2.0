import { onRequest } from "firebase-functions/v2/https";
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { GoogleGenAI } from "@google/genai";

initializeApp();
const db = getFirestore();

// Chat endpoint: reads the knowledge base from Firestore and asks Gemini
export const chat = onRequest(
  { secrets: ["GEMINI_API_KEY"], cors: true, maxInstances: 3 },
  async (req, res) => {
    if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });

    const question = String(req.body?.message ?? "").trim().slice(0, 500);
    if (!question) return res.status(400).json({ error: "Type a question first." });

    // Keep only the last 6 messages of history, with a safe shape
    const history = (Array.isArray(req.body?.history) ? req.body.history : [])
      .slice(-6)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.content ?? "").slice(0, 1000) }],
      }));

    try {
      const snap = await db.collection("knowledge").get();
      const facts = snap.docs.map((d) => `${d.get("title")}: ${d.get("text")}`).join("\n");

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const result = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents: [...history, { role: "user", parts: [{ text: question }] }],
        config: {
          systemInstruction:
            "You are the assistant on Priyanshi Tiwari's portfolio. Answer visitors' questions in 1 to 3 short sentences, " +
            "using ONLY the facts below. If the answer is not in the facts, say you don't know and suggest emailing her.\n\n" + facts,
        },
      });
      res.json({ reply: result.text || "Sorry, I couldn't answer that." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "The assistant is unavailable right now." });
    }
  }
);
