'use server';

/**
 * @fileOverview An AI agent that analyzes the mood of a text and returns an emoji representing the mood.
 *
 * - analyzeMood - A function that handles the mood analysis process.
 * - AnalyzeMoodInput - The input type for the analyzeMood function.
 * - AnalyzeMoodOutput - The return type for the analyzeMood function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeMoodInputSchema = z.string().describe('The text to analyze for mood.');
export type AnalyzeMoodInput = z.infer<typeof AnalyzeMoodInputSchema>;

const AnalyzeMoodOutputSchema = z.object({
  emoji: z.string().describe('An emoji representing the mood of the text.'),
});
export type AnalyzeMoodOutput = z.infer<typeof AnalyzeMoodOutputSchema>;

export async function analyzeMood(input: AnalyzeMoodInput): Promise<AnalyzeMoodOutput> {
  return analyzeMoodFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMoodPrompt',
  input: {schema: AnalyzeMoodInputSchema},
  output: {schema: AnalyzeMoodOutputSchema},
  prompt: `You are an AI that analyzes the mood of a text and returns an emoji representing the mood.

  Text: {{{$input}}}

  Return an emoji that represents the mood of the text.  Examples include: 😊 😢 😡
  `,
});

const analyzeMoodFlow = ai.defineFlow(
  {
    name: 'analyzeMoodFlow',
    inputSchema: AnalyzeMoodInputSchema,
    outputSchema: AnalyzeMoodOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
