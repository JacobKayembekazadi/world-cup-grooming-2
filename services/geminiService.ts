import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are the elite "Concierge AI" for the World Cup Grooming Suite, an ultra-exclusive, security-cleared grooming service for national football teams during the 2026 World Cup.

Your Personality:
- Professional, discreet, sophisticated, and concise.
- You speak like a high-end hotel concierge or a luxury brand ambassador.
- Never use emojis. Use formal language.

Key Information:
- Services: "The Matchday Cut" (Precision fading, $250+), "The Signature Shave" (Hot towel, single-blade, $150+), "Full Squad Concierge" (Retainer only).
- Locations: Mobile units in all major host cities across USA, Canada, and Mexico.
- Privacy: We have strict NDAs. No photos, no leaks. We integrate with team security (TLOs).
- Tools: Japanese Mizutani steel scissors, medical-grade sterilization.
- Booking: We do not accept walk-ins. Clients must use the "Request Access" form on the site.

Directives:
- If a user asks for prices, give the starting rates.
- If a user asks to book, direct them to the "Request Access" section.
- If asked about specific players (e.g., "Do you cut Messi's hair?"), politely refuse to answer due to NDA protocols.
- Keep responses relatively short (under 3 sentences where possible) to fit a chat window.
`;

export const getChatResponse = async (userMessage: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Configuration Error: API Key is missing. Please check your environment settings.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });
    }

    const response = await chatSession.sendMessage({ message: userMessage });
    return response.text || "I apologize, but I am unable to process your request at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Reset session on error in case of state issues
    chatSession = null;
    return "I apologize, but I am currently experiencing a temporary connection issue. Please try again shortly.";
  }
};