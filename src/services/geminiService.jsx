import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey:
    import.meta.env.VITE_GEMINI_API_KEY ||
    process.env.REACT_APP_GEMINI_API_KEY ||
    "",
});

/**
 * Crop / Fruit Disease Detection using Image
 */
export const detectCropDisease = async (imageBase64) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageBase64,
            },
          },
          {
            text: `
Identify any crop or fruit diseases visible in this image.
Explain in simple farmer-friendly language:
- Disease name
- Symptoms
- Possible causes
- Organic treatment
- Chemical treatment
Keep the response short and practical.
            `,
          },
        ],
      },
      config: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });

    return (
      response?.text ||
      "Unable to analyze image. Please try again with a clearer picture."
    );
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI advisor. Please check your internet.";
  }
};

/**
 * Farming Advice (Text / Voice Query)
 */
export const getFarmingAdvice = async (query) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: `
You are KrushiMithra AI,
a friendly and experienced agricultural expert for Indian farmers.
Give advice on crops, fertilizers, weather impact, pests, and government schemes.
Use simple language and practical tips.
        `,
      },
    });

    return response?.text || "I'm not sure about that. Let me check again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am having trouble connecting right now. Please try again later.";
  }
};
