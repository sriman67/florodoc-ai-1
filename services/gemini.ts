import { GoogleGenAI, Type } from "@google/genai";
import { DiseaseAnalysis } from "../types";

// Initialize the API client
// Note: process.env.API_KEY is injected by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    is_plant: {
      type: Type.BOOLEAN,
      description: "Whether the image contains a plant or leaf."
    },
    disease_name: {
      type: Type.STRING,
      description: "The common name of the disease or 'Healthy' if no disease is detected."
    },
    confidence: {
      type: Type.NUMBER,
      description: "Confidence score between 0 and 1."
    },
    description: {
      type: Type.STRING,
      description: "A brief description of the condition."
    },
    symptoms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of observable symptoms."
    },
    causes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Potential causes of the disease."
    },
    organic_treatment: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Organic or natural remedies."
    },
    chemical_treatment: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Chemical or fungicide treatments."
    },
    prevention: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Preventative measures for future protection."
    }
  },
  required: ["is_plant", "disease_name", "confidence", "description", "organic_treatment", "chemical_treatment"],
};

export const analyzePlantImage = async (base64Image: string, mimeType: string): Promise<DiseaseAnalysis> => {
  try {
    // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,")
    const base64Data = base64Image.includes('base64,') 
      ? base64Image.split('base64,')[1] 
      : base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          {
            text: `You are an expert plant pathologist and agronomist. Analyze this image carefully.
            1. Determine if the image contains a plant, leaf, or crop.
            2. If it is a plant, identify the specific disease, pest, or nutrient deficiency. If the plant looks healthy, state 'Healthy'.
            3. Provide a confidence score (0.0 to 1.0).
            4. List detailed symptoms, causes, and treatments (both organic and chemical).
            5. If it is NOT a plant (e.g., a person, car, animal), set 'is_plant' to false and provide a generic description in the 'description' field stating that the image does not appear to be a plant.`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA,
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from AI");
    }

    const result = JSON.parse(text) as DiseaseAnalysis;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
};