import Groq from 'groq-sdk';
import type { Mode, AIResponse } from './types';
import { prompts } from './prompts';

const client = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
});

export const getAIResponse = async (
  input: string,
  mode: Mode,
  chatHistory: { role: 'user' | 'assistant', content: string }[]
): Promise<AIResponse> => {

  const systemPrompt = prompts[mode].replace('{input}', input);

  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemPrompt },
      ...chatHistory,
      { role: 'user', content: input }
    ]
  });

  const content = response.choices[0].message.content || '';
  const clean = content.replace(/```json|```/g, '').trim();
  return JSON.parse(clean) as AIResponse;
};