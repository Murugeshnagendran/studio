'use server';

/**
 * @fileOverview An AI agent to filter out toxic comments.
 *
 * - filterToxicComment - A function that filters the input comment and returns a boolean indicating if it is toxic.
 * - ToxicCommentInput - The input type for the filterToxicComment function.
 * - ToxicCommentOutput - The return type for the filterToxicComment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ToxicCommentInputSchema = z.object({
  comment: z.string().describe('The comment to be checked for toxicity.'),
});
export type ToxicCommentInput = z.infer<typeof ToxicCommentInputSchema>;

const ToxicCommentOutputSchema = z.object({
  isToxic: z.boolean().describe('Whether the comment is toxic or not.'),
});
export type ToxicCommentOutput = z.infer<typeof ToxicCommentOutputSchema>;

export async function filterToxicComment(input: ToxicCommentInput): Promise<ToxicCommentOutput> {
  return filterToxicCommentFlow(input);
}

const toxicCommentPrompt = ai.definePrompt({
  name: 'toxicCommentPrompt',
  input: {schema: ToxicCommentInputSchema},
  output: {schema: ToxicCommentOutputSchema},
  prompt: `You are an AI that determines whether a given comment is toxic or not. Toxic comments include hate speech, harassment, threats, or any form of abusive language.

  Comment: {{{comment}}}

  Determine if the comment is toxic. Return true if toxic, false if not.`,
});

const filterToxicCommentFlow = ai.defineFlow(
  {
    name: 'filterToxicCommentFlow',
    inputSchema: ToxicCommentInputSchema,
    outputSchema: ToxicCommentOutputSchema,
  },
  async input => {
    const {output} = await toxicCommentPrompt(input);
    return output!;
  }
);
