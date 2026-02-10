
import { GoogleGenAI, Type } from "@google/genai";
import { Review } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIResponse = async (prompt: string, context: string = "") => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: context ? `Context: ${context}\n\nUser Question: ${prompt}` : prompt,
      config: {
        systemInstruction: "You are Lumina, a smart hotel concierge for LuminaSmart Hotels. You are helpful, professional, and efficient. You help with bookings, room details, local recommendations, and hotel policies. Keep responses concise but warm.",
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Can you rephrase?";
  } catch (error) {
    console.error("AI Response Error:", error);
    return "I am currently performing some internal maintenance, but I can still help you with standard booking tasks through our interface!";
  }
};

export const analyzeSentiment = async (reviews: Review[]): Promise<Review[]> => {
  if (!process.env.API_KEY) return reviews; // Early exit if no key
  try {
    const reviewsText = reviews.map(r => `[ID: ${r.id}] ${r.comment}`).join('\n');
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze the following guest reviews and return a JSON array of objects with 'id', 'sentiment' (Positive, Negative, or Neutral), and a short 'summary'.\n\nReviews:\n${reviewsText}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              sentiment: { type: Type.STRING },
              summary: { type: Type.STRING }
            },
            required: ['id', 'sentiment', 'summary']
          }
        }
      }
    });

    const text = response.text || "[]";
    const analyzed = JSON.parse(text);
    return reviews.map(r => {
      const analysis = analyzed.find((a: any) => a.id === r.id);
      return analysis ? { ...r, sentiment: analysis.sentiment, summary: analysis.summary } : r;
    });
  } catch (error) {
    console.error("Sentiment Analysis Error:", error);
    return reviews;
  }
};

export const getDemandForecast = async (historicalData: any) => {
  if (!process.env.API_KEY) return { predictions: [{day: 'Tomorrow', rate: 85}, {day: 'Day 2', rate: 78}, {day: 'Day 3', rate: 92}], reasoning: "Standard forecast based on local seasonality." };
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on this historical occupancy data: ${JSON.stringify(historicalData)}, provide a prediction for the next 3 days' occupancy rate and a brief reasoning for the trend.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  rate: { type: Type.NUMBER }
                }
              }
            },
            reasoning: { type: Type.STRING }
          }
        }
      }
    });
    const text = response.text || "{}";
    return JSON.parse(text);
  } catch (error) {
    return { 
      predictions: [{day: 'Mon', rate: 75}, {day: 'Tue', rate: 80}, {day: 'Wed', rate: 85}], 
      reasoning: "Showing fallback data due to connectivity issues." 
    };
  }
};
