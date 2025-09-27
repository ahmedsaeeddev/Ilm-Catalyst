'use server';

/**
 * @fileOverview Content Curator agent that fetches curriculum-aligned passages and practice items.
 *
 * - curateContentBasedOnAssessment - A function that initiates content curation based on assessment results and adaptation recommendations.
 * - CurateContentBasedOnAssessmentInput - The input type for the curateContentBasedOnAssessment function.
 * - CurateContentBasedOnAssessmentOutput - The return type for the curateContentBasedOnAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define schemas for input and output
const CurateContentBasedOnAssessmentInputSchema = z.object({
  assessmentResults: z.string().describe('The results from the assessment agent.'),
  adaptationRecommendations: z.string().describe('Recommendations from the adaptation agent.'),
  curriculumData: z.string().describe('Curriculum data to select content from.'),
});
export type CurateContentBasedOnAssessmentInput = z.infer<typeof CurateContentBasedOnAssessmentInputSchema>;

const CurateContentBasedOnAssessmentOutputSchema = z.object({
  relevantContent: z.string().describe('Curriculum-aligned passages and practice items.'),
});
export type CurateContentBasedOnAssessmentOutput = z.infer<typeof CurateContentBasedOnAssessmentOutputSchema>;

// Exported function to initiate the flow
export async function curateContentBasedOnAssessment(input: CurateContentBasedOnAssessmentInput): Promise<CurateContentBasedOnAssessmentOutput> {
  return curateContentBasedOnAssessmentFlow(input);
}

// Define the prompt
const curateContentPrompt = ai.definePrompt({
  name: 'curateContentPrompt',
  input: {schema: CurateContentBasedOnAssessmentInputSchema},
  output: {schema: CurateContentBasedOnAssessmentOutputSchema},
  prompt: `You are a content curator agent. Based on the student's assessment results and adaptation recommendations, fetch curriculum-aligned passages and practice items.

Assessment Results: {{{assessmentResults}}}
Adaptation Recommendations: {{{adaptationRecommendations}}}
Curriculum Data: {{{curriculumData}}}

Provide only the relevant content and practice items. Do not include any extra explanation.`,
});

// Define the flow
const curateContentBasedOnAssessmentFlow = ai.defineFlow(
  {
    name: 'curateContentBasedOnAssessmentFlow',
    inputSchema: CurateContentBasedOnAssessmentInputSchema,
    outputSchema: CurateContentBasedOnAssessmentOutputSchema,
  },
  async input => {
    const {output} = await curateContentPrompt(input);
    return output!;
  }
);
