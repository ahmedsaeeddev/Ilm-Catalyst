// src/ai/flows/adjust-learning-path-dynamically.ts
'use server';

/**
 * @fileOverview The adaptation agent dynamically adjusts the learning path based on student performance.
 *
 * - adjustLearningPath - A function that adjusts the learning path.
 * - AdjustLearningPathInput - The input type for the adjustLearningPath function.
 * - AdjustLearningPathOutput - The return type for the adjustLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustLearningPathInputSchema = z.object({
  accuracy: z
    .number()
    .describe(
      'The accuracy of the student on the previous assessment (0 to 1).'
    ),
  timeOnTask: z
    .number()
    .describe('The time spent by the student on the previous task in seconds.'),
  hintsRequested: z
    .number()
    .describe('The number of hints requested by the student on the previous task.'),
  currentDifficulty: z
    .string()
    .describe('The current difficulty level of the learning material.'),
  masteryLevel: z
    .string()
    .describe('The current mastery level of the student.'),
});
export type AdjustLearningPathInput = z.infer<
  typeof AdjustLearningPathInputSchema
>;

const AdjustLearningPathOutputSchema = z.object({
  suggestedDifficulty: z
    .string()
    .describe('The suggested difficulty level for the next learning material.'),
  suggestedMasteryLevel: z
    .string()

    .describe('The suggested mastery level for the next learning material.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested adjustments.'),
});
export type AdjustLearningPathOutput = z.infer<
  typeof AdjustLearningPathOutputSchema
>;

export async function adjustLearningPath(
  input: AdjustLearningPathInput
): Promise<AdjustLearningPathOutput> {
  return adjustLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustLearningPathPrompt',
  input: {schema: AdjustLearningPathInputSchema},
  output: {schema: AdjustLearningPathOutputSchema},
  prompt: `You are an expert learning path adaptation agent. Based on the student's performance, suggest the next difficulty and mastery level.

  Consider the following factors:
  - Accuracy: {{{accuracy}}}
  - Time on task: {{{timeOnTask}}}
  - Hints requested: {{{hintsRequested}}}
  - Current difficulty: {{{currentDifficulty}}}
  - Current mastery level: {{{masteryLevel}}}

  Reason your suggestion step by step, and respond with JSON. Ensure the suggested difficulty and mastery level are appropriate given the student's prior performance and current skill level.

  Here is an example:
  {
    "suggestedDifficulty": "Medium",
    "suggestedMasteryLevel": "Proficient",
    "reasoning": "Based on the student's high accuracy and low hints requested, but significant time on task, increase the difficulty and maintain mastery level."
  }
  `,
});

const adjustLearningPathFlow = ai.defineFlow(
  {
    name: 'adjustLearningPathFlow',
    inputSchema: AdjustLearningPathInputSchema,
    outputSchema: AdjustLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
