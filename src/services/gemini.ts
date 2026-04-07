import { GoogleGenAI, Type } from "@google/genai";
import { RippleReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateRippleReport(prompt: string, language: 'en' | 'zh'): Promise<RippleReport> {
  const model = "gemini-2.5-flash";
  
  const langInstruction = language === 'zh' 
    ? "IMPORTANT: All text fields in the JSON output MUST be in Simplified Chinese (zh-CN)." 
    : "IMPORTANT: All text fields in the JSON output MUST be in English.";

  const systemInstruction = `
    You are a futuristic think-tank AI designed to analyze "what-if" scenarios.
    Your goal is to explore the ripple effects of a single change across multiple domains (Business, Politics, Environment, Society, Technology).
    
    ${langInstruction}

    Output a JSON object with the following structure:
    {
      "prompt": "The original user prompt (translated to target language if necessary)",
      "summary": "A concise, 2-sentence executive summary of the change.",
      "immediateImpacts": [
        { "domain": "Business", "impact": "...", "order": "first" },
        { "domain": "Politics", "impact": "...", "order": "first" }
        // ... 3-4 key immediate impacts
      ],
      "rippleEffects": [
        { "domain": "Society", "impact": "...", "order": "second" },
        { "domain": "Environment", "impact": "...", "order": "third" }
        // ... 4-5 deeper, cascading consequences (2nd and 3rd order)
      ],
      "scenarios": [
        {
          "title": "Scenario Title",
          "description": "A vivid, plausible future scenario combining multiple domains.",
          "likelihood": "Medium",
          "tags": ["Dystopian", "Economic"]
        }
        // ... 2-3 distinct scenarios
      ]
    }
    
    Keep the tone objective, insightful, and slightly provocative. Avoid generic statements.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
          role: "user",
          parts: [{ text: `Analyze this scenario: "${prompt}"` }],
        },
      ],
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prompt: { type: Type.STRING },
            summary: { type: Type.STRING },
            immediateImpacts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  domain: { type: Type.STRING },
                  impact: { type: Type.STRING },
                  order: { type: Type.STRING, enum: ["first", "second", "third"] },
                },
                required: ["domain", "impact", "order"],
              },
            },
            rippleEffects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  domain: { type: Type.STRING },
                  impact: { type: Type.STRING },
                  order: { type: Type.STRING, enum: ["first", "second", "third"] },
                },
                required: ["domain", "impact", "order"],
              },
            },
            scenarios: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  likelihood: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                  tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["title", "description", "likelihood", "tags"],
              },
            },
          },
          required: ["prompt", "summary", "immediateImpacts", "rippleEffects", "scenarios"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as RippleReport;
  } catch (error) {
    console.error("Error generating report:", error);
    throw error;
  }
}
