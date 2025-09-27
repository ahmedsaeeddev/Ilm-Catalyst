'use server';
/**
 * @fileOverview Generates an image for a given educational concept.
 *
 * - generateImageForConcept - A function that creates an image based on a concept string.
 * - GenerateImageForConceptInput - The input type for the generateImageForConcept function.
 * - GenerateImageForConceptOutput - The return type for the generateImageForConcept function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateImageForConceptInputSchema = z.object({
  concept: z.string().describe('The educational concept to visualize.'),
});
export type GenerateImageForConceptInput = z.infer<
  typeof GenerateImageForConceptInputSchema
>;

const GenerateImageForConceptOutputSchema = z.object({
  imageUrl: z
    .string()
    .describe('The data URI of the generated image.'),
});
export type GenerateImageForConceptOutput = z.infer<
  typeof GenerateImageForConceptOutputSchema
>;

export async function generateImageForConcept(
  input: GenerateImageForConceptInput
): Promise<GenerateImageForConceptOutput> {
  return generateImageForConceptFlow(input);
}

const generateImageForConceptFlow = ai.defineFlow(
  {
    name: 'generateImageForConceptFlow',
    inputSchema: GenerateImageForConceptInputSchema,
    outputSchema: GenerateImageForConceptOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a clear, educational, and visually appealing diagram or illustration for the following concept: ${input.concept}. The image should be simple enough for a student to understand, with clear labels if necessary. Avoid overly complex or abstract representations. Style: Flat illustration, educational diagram.`,
    });
    
    if (!media.url) {
      throw new Error('Image generation failed.');
    }

    return { imageUrl: media.url };
  }
);
