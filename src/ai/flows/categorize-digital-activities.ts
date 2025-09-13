'use server';
/**
 * @fileOverview An AI agent that categorizes digital activities as productive or distracting.
 *
 * - categorizeActivity - A function that categorizes a digital activity.
 * - CategorizeActivityInput - The input type for the categorizeActivity function.
 * - CategorizeActivityOutput - The return type for the categorizeActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeActivityInputSchema = z.object({
  activityDescription: z
    .string()
    .describe('A description of the digital activity to categorize.'),
});
export type CategorizeActivityInput = z.infer<typeof CategorizeActivityInputSchema>;

const CategorizeActivityOutputSchema = z.object({
  category: z
    .enum(['productive', 'distracting'])
    .describe('The category of the digital activity.'),
  reason: z.string().describe('The reason for the categorization.'),
});
export type CategorizeActivityOutput = z.infer<typeof CategorizeActivityOutputSchema>;

export async function categorizeActivity(
  input: CategorizeActivityInput
): Promise<CategorizeActivityOutput> {
  return categorizeActivityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeActivityPrompt',
  input: {schema: CategorizeActivityInputSchema},
  output: {schema: CategorizeActivityOutputSchema},
  prompt: `You are an AI assistant that categorizes digital activities as either productive or distracting.

  Given the following activity description, determine whether it is productive or distracting. Explain your reasoning.

  Activity Description: {{{activityDescription}}}
  `,
});

const categorizeActivityFlow = ai.defineFlow(
  {
    name: 'categorizeActivityFlow',
    inputSchema: CategorizeActivityInputSchema,
    outputSchema: CategorizeActivityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
