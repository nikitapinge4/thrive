import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface ThriveInsights {
  recommendation: string;
  rationale: string;
  nudge: string;
}

export async function getWellnessNudge(
  userData: {
    name: string;
    cyclePhase: string;
    habits: { name: string; status: string; target: string | number; current: string | number }[];
    workIntensity: string;
  }
): Promise<ThriveInsights> {
  const prompt = `
    You are Thrive, a proactive wellness companion for high-achieving women. 
    You use behavioral science (habit formation, nudge economics) and menstrual cycle intelligence.
    
    Current User Data:
    - Name: ${userData.name}
    - Cycle Phase: ${userData.cyclePhase}
    - Recent Habits: ${JSON.stringify(userData.habits)}
    - User's reported state: ${userData.workIntensity} (demanding career context)
    
    Tasks:
    1. Provide a personalized fitness/wellness recommendation based on their cycle phase.
    2. Explain the hormonal rationale concisely.
    3. Craft a subtle "nudge" to help them bridge the intention-action gap for their most lagging habit.
    
    Return the response as a JSON object with keys: recommendation, rationale, nudge.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    return JSON.parse(text) as ThriveInsights;
  } catch (error) {
    console.error("Error fetching wellness nudge:", error);
    return {
      recommendation: "Focus on gentle movement today.",
      rationale: "Always listen to your body first when data is unavailable.",
      nudge: "A 5-minute walk is better than a 0-minute workout."
    };
  }
}
