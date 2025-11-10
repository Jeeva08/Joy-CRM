
import { GoogleGenAI } from "@google/genai";

// FIX: Conditionally initialize GoogleGenAI client only when API_KEY is available from environment variables.
// This prevents potential issues with an uninitialized client and aligns with SDK best practices.
const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : undefined;

if (!ai) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

export const generateText = async (prompt: string): Promise<string> => {
  if (!ai) {
    return Promise.resolve("AI functionality is disabled. Please configure your API key.");
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful assistant for a freelancer. Your responses should be concise, professional, and ready to be used in a business context, such as emails or summaries.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating text with Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred while contacting the AI model: ${error.message}`;
    }
    return "An unknown error occurred while contacting the AI model.";
  }
};
