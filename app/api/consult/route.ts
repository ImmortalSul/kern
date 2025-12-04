import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, Type } from "@google/genai";
import { TypoConsultation } from "../../../types";

const apiKey = process.env.GEMINI_API_KEY || '';

export async function POST(request: NextRequest) {
  if (!apiKey) {
    return NextResponse.json({ error: "API Key missing" }, { status: 500 });
  }

  try {
    const { brandDescription } = await request.json();

    if (!brandDescription) {
      return NextResponse.json({ error: "Brand description required" }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Act as a world-class typography consultant and art director. 
      Analyze the following brand/project description: "${brandDescription}".
      
      Provide a typographic identity consultation.
      Return a JSON object with:
      1. 'analysis': A sophisticated, short paragraph analyzing the emotional weight of their description.
      2. 'recommendations': An array of 2 distinct font pairing concepts. Each concept should have:
         - 'headerFont': A specific font name (Google Fonts preferred).
         - 'bodyFont': A specific font name.
         - 'rationale': Why this pairing works.
         - 'vibe': A 2-3 word abstract descriptor (e.g., "Swiss Modernist", "Romantic Brutalism").
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  headerFont: { type: Type.STRING },
                  bodyFont: { type: Type.STRING },
                  rationale: { type: Type.STRING },
                  vibe: { type: Type.STRING },
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      return NextResponse.json({ error: "No response from AI" }, { status: 500 });
    }

    const data = JSON.parse(text) as TypoConsultation;
    return NextResponse.json(data);

  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: "Failed to get consultation" }, { status: 500 });
  }
}
