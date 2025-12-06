import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import { Scenario } from '../types';

const getAiClient = () => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateHighEqReply = async (
  text: string,
  scenario: Scenario
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Using gemini-2.5-flash for efficient text generation
    const modelId = 'gemini-2.5-flash';
    
    const userPrompt = `
      场景/关系：${scenario}
      对方说的话：${text}
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balanced creativity and adherence
      }
    });

    if (!response.text) {
      throw new Error("No response generated from the model.");
    }

    return response.text;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate reply.");
  }
};
