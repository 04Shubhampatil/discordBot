import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

const generationConfig = {
  temperature: 0.6,
  topP: 0.9,
  maxOutputTokens: 2048,
  responseMimeType: "text/plain",
};

async function run(prompt) {
  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }]}],
      generationConfig,
    });

    const text = result.response.text().replace(/[*#/+|]/g, "");
    console.log(text);
    return text;
  } catch (err) {
    console.error("Gemini request failed:", err.message || err);
    throw err;
  }
}
export default run;
