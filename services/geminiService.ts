import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse, RiskLevel } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeTransaction = async (
  transactionDetails: string
): Promise<AnalysisResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the following credit card transaction for potential fraud. 
      Consider context like amount, merchant category, and location plausibility (assuming user is US-based).
      
      Transaction: "${transactionDetails}"
      
      Return a JSON object with a risk score (0-100), risk level (LOW, MEDIUM, HIGH, CRITICAL), a list of reasoning points, and a recommendation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER },
            riskLevel: { 
              type: Type.STRING, 
              enum: [RiskLevel.LOW, RiskLevel.MEDIUM, RiskLevel.HIGH, RiskLevel.CRITICAL] 
            },
            reasoning: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            recommendation: { type: Type.STRING }
          },
          required: ["riskScore", "riskLevel", "reasoning", "recommendation"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AnalysisResponse;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback response in case of API error
    return {
      riskScore: 0,
      riskLevel: RiskLevel.LOW,
      reasoning: ["Analysis service currently unavailable", "Defaulting to safe state"],
      recommendation: "Manual review required"
    };
  }
};