

import "dotenv/config";
import OpenAI from "openai";

// console.log(process.env.NEXT_PUBLIC_GITHUB_TOKEN);
// if (!process.env.NEXT_PUBLIC_GITHUB_TOKEN) {
//   throw new Error("❌ Missing GITHUB_TOKEN in .env file");
// }

export const openaiClient = new OpenAI({
  baseURL: "https://models.github.ai/inference",
  apiKey: process.env.NEXT_PUBLIC_GITHUB_OPENAI_API_KEY,
});

export const modelName = "openai/gpt-4o-mini";
