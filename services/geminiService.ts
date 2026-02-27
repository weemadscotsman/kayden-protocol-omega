
import { GoogleGenAI, Type } from "@google/genai";
import { ScanResult } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const detectGoblin = async (imageDataBase64: string): Promise<ScanResult> => {
  const ai = getAI();
  const prompt = `Analyze this image for Kayden-class goblin activity. Identify the current 'form' (e.g., Shark, Jester, Baby, Normal Humanoid), estimate the G-Level (Goblin Level 1-100), and provide a threat assessment based on the 'Omega Edition' protocols. Return the data in valid JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { data: imageDataBase64.split(',')[1], mimeType: 'image/jpeg' } }
          ]
        }
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detected: { type: Type.BOOLEAN },
            gLevel: { type: Type.NUMBER },
            form: { type: Type.STRING },
            threatLevel: { type: Type.STRING },
            recommendedProtocol: { type: Type.STRING },
            aiCommentary: { type: Type.STRING }
          },
          required: ['detected', 'gLevel', 'form', 'threatLevel', 'recommendedProtocol', 'aiCommentary']
        }
      }
    });

    return JSON.parse(response.text || '{}') as ScanResult;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return {
      detected: true,
      gLevel: 99,
      form: "UNKNOWN/ELUSIVE",
      threatLevel: "CRITICAL",
      recommendedProtocol: "PROTOCOL 7 (ACCEPTANCE OF FUTILITY)",
      aiCommentary: "The goblin is jamming our sensors. Assume breach."
    };
  }
};

export const generateJammingNarrative = async (situation: string): Promise<string> => {
  const ai = getAI();
  const prompt = `A Kayden-class goblin is attempting: "${situation}". As per Protocol 2 (Narrative Jamming) and Protocol 6 (Strategic Distraction), generate a highly confusing, absurd, or mission-based response to distract the goblin. The goal is to 'kill 73% of schemes' instantly. Make it weird, funny, and slightly military in tone.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: situation,
      config: {
        systemInstruction: "You are the OMEGA PROTOCOL AI. Your job is to help a dad survive a chaotic child using tactical humor and absurd logic."
      }
    });
    return response.text || "PROTOCOL 0: SILENCE DETECTED. RETREAT.";
  } catch (error) {
    return "LOGGING COMMENCED. SCHEME TERMINATED.";
  }
};
