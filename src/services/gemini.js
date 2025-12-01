import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
});

// TEXT ONLY
export const askText = async (prompt) => {
  const result = await model.generateContent(prompt);
  return result.response.text();
};

// IMAGE + TEXT
export const askImage = async (prompt, base64Image) => {
  const result = await model.generateContent([
    prompt,
    {
      inlineData: {
        data: base64Image,
        mimeType: "image/jpeg", // or "image/png"
      },
    },
  ]);

  return result.response.text();
};

export { model };
