
import { GoogleGenAI, Type } from "@google/genai";
import { WebsiteConfig } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateWebsiteStructure = async (prompt: string): Promise<WebsiteConfig> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Design a high-converting, modern landing page for: ${prompt}. 
    Provide a comprehensive structure including hero, features, about, and testimonials. 
    Each section should have a detailed text content and a prompt for an associated high-quality image.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          tagline: { type: Type.STRING },
          theme: {
            type: Type.OBJECT,
            properties: {
              primaryColor: { type: Type.STRING, description: "Tailwind color class like 'blue-600'" },
              secondaryColor: { type: Type.STRING, description: "Tailwind color class" },
              accentColor: { type: Type.STRING },
              darkMode: { type: Type.BOOLEAN }
            },
            required: ["primaryColor", "secondaryColor", "accentColor", "darkMode"]
          },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, description: "hero, features, about, testimonials, pricing, or footer" },
                title: { type: Type.STRING },
                subtitle: { type: Type.STRING },
                content: { type: Type.STRING },
                imagePrompt: { type: Type.STRING, description: "A detailed prompt for generating an image for this section" },
                cta: {
                  type: Type.OBJECT,
                  properties: {
                    text: { type: Type.STRING },
                    link: { type: Type.STRING }
                  }
                },
                items: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      icon: { type: Type.STRING, description: "Lucide icon name (e.g., Rocket, Zap, Heart)" }
                    }
                  }
                }
              },
              required: ["type", "title"]
            }
          }
        },
        required: ["name", "tagline", "theme", "sections"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as WebsiteConfig;
};

export const generateImageForSection = async (prompt: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `High quality professional photography/digital art for a website: ${prompt}` }]
      },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image generation failed:", error);
  }
  return null;
};
