import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface ImageGenerationResult {
  imageUrl: string | null;
  error: string | null;
}

export const generateNeuroImage = async (
  prompt: string,
  aspectRatio: AspectRatio
): Promise<ImageGenerationResult> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
      },
    });

    const base64ImageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    
    if (!base64ImageBytes) {
      return { imageUrl: null, error: "Не удалось сгенерировать изображение. Попробуйте изменить промпт." };
    }

    const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
    return { imageUrl, error: null };

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    let errorMessage = "Произошла ошибка при генерации.";
    if (error.message && error.message.includes("SAFETY")) {
        errorMessage = "Запрос отклонен фильтрами безопасности. Пожалуйста, смягчите описание.";
    } else if (error.message) {
        errorMessage = `Ошибка: ${error.message}`;
    }
    return { imageUrl: null, error: errorMessage };
  }
};