import { GoogleGenAI } from '@google/genai';
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY
console.log('gemini key', GEMINI_API_KEY);

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function getRecipeFromChefClaude(ingredientsString) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make! You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page.`,
  });
  return response.candidates[0].content.parts[0].text;
}

