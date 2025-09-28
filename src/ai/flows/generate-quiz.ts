'use server';
/**
 * @fileOverview Generates a quiz based on a topic, difficulty, and number of questions.
 *
 * - generateQuiz - A function that creates a quiz.
 */

import { ai } from '@/ai/genkit';
import { GenerateQuizInputSchema, GenerateQuizOutputSchema, type GenerateQuizInput, type GenerateQuizOutput } from '@/lib/quiz-types';


export async function generateQuiz(
  input: GenerateQuizInput
): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}


const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: { schema: GenerateQuizInputSchema },
  output: { schema: GenerateQuizOutputSchema },
  prompt: `You are a Quiz Generation expert. Create a multiple-choice quiz based on the following criteria.
Ensure that you only provide the JSON output and nothing else. Do not provide any explanations for the answers.

Topic: {{{topic}}}
Difficulty: {{{difficulty}}}
Number of Questions: {{{numQuestions}}}

Generate the questions and options. For each question, provide 4 options.
`,
});


const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
