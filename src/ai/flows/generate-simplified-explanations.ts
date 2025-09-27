// src/ai/flows/generate-simplified-explanations.ts
'use server';

/**
 * @fileOverview This file contains the Genkit flow for generating simplified explanations of complex concepts.
 *
 * - generateSimplifiedExplanation - A function that simplifies complex concepts using generative AI.
 * - GenerateSimplifiedExplanationInput - The input type for the generateSimplifiedExplanation function.
 * - GenerateSimplifiedExplanationOutput - The return type for the generateSimplifiedExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSimplifiedExplanationInputSchema = z.object({
  concept: z.string().describe('The complex concept to be simplified.'),
  gradeLevel: z.number().describe('The grade level for which the explanation should be simplified.'),
  language: z.enum(['Urdu', 'English']).describe('The language for the simplified explanation.'),
});

export type GenerateSimplifiedExplanationInput = z.infer<typeof GenerateSimplifiedExplanationInputSchema>;

const GenerateSimplifiedExplanationOutputSchema = z.object({
  simplifiedExplanation: z.string().describe('The simplified explanation of the concept.'),
});

export type GenerateSimplifiedExplanationOutput = z.infer<typeof GenerateSimplifiedExplanationOutputSchema>;

export async function generateSimplifiedExplanation(input: GenerateSimplifiedExplanationInput): Promise<GenerateSimplifiedExplanationOutput> {
  return generateSimplifiedExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSimplifiedExplanationPrompt',
  input: {schema: GenerateSimplifiedExplanationInputSchema},
  output: {schema: GenerateSimplifiedExplanationOutputSchema},
  prompt: `You are an expert tutor specializing in simplifying complex concepts for students.

You will receive a concept, a target grade level, and a language.

Your task is to provide a simplified explanation of the concept, appropriate for the given grade level and in the specified language.

Concept: {{{concept}}}
Grade Level: {{{gradeLevel}}}
Language: {{{language}}}

Simplified Explanation:`, 
});

const generateSimplifiedExplanationFlow = ai.defineFlow(
  {
    name: 'generateSimplifiedExplanationFlow',
    inputSchema: GenerateSimplifiedExplanationInputSchema,
    outputSchema: GenerateSimplifiedExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
