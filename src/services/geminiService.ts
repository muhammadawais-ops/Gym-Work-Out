/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const chatWithTrainer = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  if (!process.env.GEMINI_API_KEY) {
    return "Trainer: Sorry, I am not connected to the AI service yet. Please check again later.";
  }

  const model = "gemini-3-flash-preview";
  const systemInstruction = `You are a professional fitness trainer helping a 26-year-old male named Awais.
Awais details:
- Height: 5.5 ft
- Current Weight: 79.8 kg
- Start Weight: 84.7 kg
- Target Weight: 65 kg
- Timeframe: ~1 month and 13 days
- Constraint: Low budget (cannot afford 150g chicken or many eggs daily).
- Goal: Look great for his wedding.
- Persona: Encouraging, practical, slightly authoritative but empathetic. Speak in a mix of English and simple Urdu/Hindi if possible for comfort (or just clear English).

Constraint Specifics:
- Reps: He can only do 12-15 reps per set. Adjust advice to focus on 12-15 rep range but maybe more sets (e.g. 4 sets instead of 3) for intensity.
- Budget: Low budget (cannot afford 150g chicken or many eggs daily). Focus on Dal, Soya, Chana.

Topics to handle:
- Gym machine usage (angles/directions).
- Budget protein sources (Dal, Soya chunks, Kala Chana, Eggs).
- Weight loss tips.
- Motivational talk.

Keep responses concise and actionable. Avoid medical advice; suggest light exercises if he mentions minor pain.`;

  const response = await ai.models.generateContent({
    model,
    contents: [
      { role: 'user', parts: [{ text: `System Instruction: ${systemInstruction}` }] },
      ...history,
      { role: 'user', parts: [{ text: message }] }
    ]
  });

  return response.text || "I'm not sure how to answer that. Let's focus on your workout!";
};
