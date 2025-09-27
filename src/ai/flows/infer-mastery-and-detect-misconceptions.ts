// src/ai/flows/infer-mastery-and-detect-misconceptions.ts
'use server';
/**
 * @fileOverview Infers student mastery and detects misconceptions based on quiz answers.
 *
 * - inferMasteryAndDetectMisconceptions - A function that handles the mastery inference and misconception detection process.
 * - InferMasteryAndDetectMisconceptionsInput - The input type for the inferMasteryAndDetectMisconceptions function.
 * - InferMasteryAndDetectMisconceptionsOutput - The return type for the inferMasteryAndDetectMisconceptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InferMasteryAndDetectMisconceptionsInputSchema = z.object({
  quizId: z.string().describe('The ID of the quiz.'),
  studentId: z.string().describe('The ID of the student taking the quiz.'),
  answers: z.record(z.string(), z.string()).describe('A map of question IDs to student answers.'),
  curriculumContext: z.string().describe('Relevant curriculum information for context.'),
});
export type InferMasteryAndDetectMisconceptionsInput = z.infer<typeof InferMasteryAndDetectMisconceptionsInputSchema>;

const InferMasteryAndDetectMisconceptionsOutputSchema = z.object({
  masteryLevel: z.number().describe('A numerical value (0-1) indicating the student\u2019s mastery level of the concepts covered in the quiz.'),
  misconceptions: z.array(z.string()).describe('An array of strings, each describing a specific misconception the student has demonstrated.'),
  reasoning: z.string().describe('Explanation for the mastery level and misconceptions identified.'),
});
export type InferMasteryAndDetectMisconceptionsOutput = z.infer<typeof InferMasteryAndDetectMisconceptionsOutputSchema>;

export async function inferMasteryAndDetectMisconceptions(
  input: InferMasteryAndDetectMisconceptionsInput
): Promise<InferMasteryAndDetectMisconceptionsOutput> {
  return inferMasteryAndDetectMisconceptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'inferMasteryAndDetectMisconceptionsPrompt',
  input: {
    schema: InferMasteryAndDetectMisconceptionsInputSchema,
  },
  output: {
    schema: InferMasteryAndDetectMisconceptionsOutputSchema,
  },
  prompt: `You are an expert educational assessment specialist. Your task is to analyze a student's quiz answers and determine their mastery level and identify any misconceptions.

  Here's the quiz ID: {{{quizId}}}
  Here's the student ID: {{{studentId}}}
  Here are the student's answers: {{{answers}}}
  Here is the relevant curriculum context: {{{curriculumContext}}}

  Please provide:
  1.  A numerical masteryLevel (0-1) of the student's understanding of the concepts.
  2.  An array of misconceptions that the student demonstrates through their answers.
  3.  Your detailed reasoning for the assigned mastery level and identified misconceptions.

  Make sure your response matches the InferMasteryAndDetectMisconceptionsOutputSchema schema.`, // changed prompt here
});

const inferMasteryAndDetectMisconceptionsFlow = ai.defineFlow(
  {
    name: 'inferMasteryAndDetectMisconceptionsFlow',
    inputSchema: InferMasteryAndDetectMisconceptionsInputSchema,
    outputSchema: InferMasteryAndDetectMisconceptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
