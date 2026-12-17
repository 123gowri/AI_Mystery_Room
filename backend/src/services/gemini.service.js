import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '../config/env.js';
import { ApiError } from '../utils/apiResponse.js';

let model;
function getModel() {
  if (!env.geminiApiKey) throw new ApiError(503, 'AI mystery generation is unavailable until GEMINI_API_KEY is configured on the backend.', 'AI_NOT_CONFIGURED');
  model ||= new GoogleGenerativeAI(env.geminiApiKey).getGenerativeModel({ model: env.geminiModel, generationConfig: { responseMimeType: 'application/json', temperature: 0.8 } });
  return model;
}

export async function generateJson(prompt) {
  let response;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await getModel().generateContent(prompt);
      break;
    } catch (error) {
      if (error.errorCode === 'AI_NOT_CONFIGURED') throw error;
      if (error.status !== 503) throw error;
      if (attempt === 2) {
        throw new ApiError(503, 'The AI service is temporarily busy. Please wait a moment and try again.', 'AI_TEMPORARILY_UNAVAILABLE');
      }
      const delay = 500 * (2 ** attempt);
      console.warn(`Gemini is temporarily unavailable; retrying in ${delay}ms.`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  const text = response.response.text().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try { return JSON.parse(text); } catch { throw new ApiError(502, 'The mystery service returned an unreadable case. Please try again.', 'INVALID_AI_RESPONSE'); }
}
