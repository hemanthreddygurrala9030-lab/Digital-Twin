'use server';

/**
 * @fileOverview A flow for generating personalized insights and actionable recommendations based on user's digital habits.
 *
 * - generatePersonalizedInsights - A function that generates personalized insights and recommendations.
 * - GeneratePersonalizedInsightsInput - The input type for the generatePersonalizedInsights function.
 * - GeneratePersonalizedInsightsOutput - The return type for the generatePersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedInsightsInputSchema = z.object({
  digitalHabitsData: z
    .string()
    .describe(
      'A JSON string containing the user digital habits data, including time allocation across applications and websites.'
    ),
});
export type GeneratePersonalizedInsightsInput = z.infer<
  typeof GeneratePersonalizedInsightsInputSchema
>;

const GeneratePersonalizedInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights and actionable recommendations.'),
});
export type GeneratePersonalizedInsightsOutput = z.infer<
  typeof GeneratePersonalizedInsightsOutputSchema
>;

export async function generatePersonalizedInsights(
  input: GeneratePersonalizedInsightsInput
): Promise<GeneratePersonalizedInsightsOutput> {
  return generatePersonalizedInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedInsightsPrompt',
  input: {schema: GeneratePersonalizedInsightsInputSchema},
  output: {schema: GeneratePersonalizedInsightsOutputSchema},
  prompt: `You are an AI assistant specialized in providing personalized insights and actionable recommendations based on user's digital habits data.

  Analyze the following user data, which represents their digital habits, and provide insightful observations and practical recommendations to improve their digital well-being and focus.

  Data: {{{digitalHabitsData}}}

  Focus on identifying patterns, suggesting time management strategies, and highlighting potential areas for improvement.
  The response should be a well-structured paragraph.
  `,
});

const generatePersonalizedInsightsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedInsightsFlow',
    inputSchema: GeneratePersonalizedInsightsInputSchema,
    outputSchema: GeneratePersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
