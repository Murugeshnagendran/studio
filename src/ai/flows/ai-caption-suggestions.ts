'use server';

/**
 * @fileOverview Generates caption suggestions for images using AI.
 *
 * - generateCaptionSuggestions - A function that generates caption suggestions for an image.
 * - GenerateCaptionSuggestionsInput - The input type for the generateCaptionSuggestions function.
 * - GenerateCaptionSuggestionsOutput - The return type for the generateCaptionSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCaptionSuggestionsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateCaptionSuggestionsInput = z.infer<
  typeof GenerateCaptionSuggestionsInputSchema
>;

const GenerateCaptionSuggestionsOutputSchema = z.object({
  captions: z.array(z.string()).describe('An array of suggested captions.'),
});
export type GenerateCaptionSuggestionsOutput = z.infer<
  typeof GenerateCaptionSuggestionsOutputSchema
>;

export async function generateCaptionSuggestions(
  input: GenerateCaptionSuggestionsInput
): Promise<GenerateCaptionSuggestionsOutput> {
  return generateCaptionSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCaptionSuggestionsPrompt',
  input: {schema: GenerateCaptionSuggestionsInputSchema},
  output: {schema: GenerateCaptionSuggestionsOutputSchema},
  prompt: `You are an AI assistant that suggests captions for images.

  Given the following image, suggest 3 captions that would be appropriate for a social media post.

  Image: {{media url=photoDataUri}}

  Respond with an array of captions. Do not include any additional information.`,
});

const generateCaptionSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateCaptionSuggestionsFlow',
    inputSchema: GenerateCaptionSuggestionsInputSchema,
    outputSchema: GenerateCaptionSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
