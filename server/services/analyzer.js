import OpenAI from "openai";
import dotenv from "dotenv";
import { buildPrompt } from "../prompts/researchPrompt.js";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL
});

export const analyzeDocument = async (text) => {
  const completion = await openai.chat.completions.create({
    model: "llama-3.1-8b-instant",
    temperature: 0,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: "You are a strict extraction engine." },
      { role: "user", content: buildPrompt(text) }
    ]
  });

  const data = JSON.parse(completion.choices[0].message.content);

  if (data.guidance.revenue.value === "Not Mentioned")
    data.missing_sections.push("Revenue guidance missing");

  if (data.guidance.margin.value === "Not Mentioned")
    data.missing_sections.push("Margin guidance missing");

  if (data.guidance.capex.value === "Not Mentioned")
    data.missing_sections.push("Capex guidance missing");

  if (data.capacity_utilization.value === "Not Mentioned")
    data.missing_sections.push("Capacity utilization missing");

  return data;
};
