import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Generative Language API(v1beta)에서 실제로 노출되는 모델 ID만 사용합니다.
 */
export const GEMINI_MODEL_CANDIDATES = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.0-flash-001',
  'gemini-1.5-flash-002',
  'gemini-1.5-flash',
  'gemini-1.5-pro-002',
] as const;

export async function generateGeminiText(apiKey: string, prompt: string): Promise<string> {
  const genAI = new GoogleGenerativeAI(apiKey);
  let lastError: unknown;

  for (const modelName of GEMINI_MODEL_CANDIDATES) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const trimmed = text.trim();
      if (trimmed) return trimmed;
    } catch (e) {
      lastError = e;
    }
  }

  throw lastError ?? new Error('Gemini 응답이 비어 있습니다.');
}
