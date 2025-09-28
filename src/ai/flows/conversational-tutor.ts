'use server';
/**
 * @fileOverview A conversational tutor that answers student questions.
 *
 * - conversationalTutor - A function that handles the conversational tutoring process.
 * - ConversationalTutorInput - The input type for the conversationalTutor function.
 * - ConversationalTutorOutput - The return type for the conversationalTutor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ConversationalTutorInputSchema = z.object({
  message: z.string().describe('The student’s message or question.'),
  gradeLevel: z.number().describe('The target grade level for the explanation.'),
  responseLength: z.enum(['Short', 'Medium', 'Detailed']).describe('The desired length of the response.'),
});
export type ConversationalTutorInput = z.infer<
  typeof ConversationalTutorInputSchema
>;

const ConversationalTutorOutputSchema = z.object({
  response: z
    .string()
    .describe('The tutor’s educational and helpful response.'),
});
export type ConversationalTutorOutput = z.infer<
  typeof ConversationalTutorOutputSchema
>;

export async function conversationalTutor(
  input: ConversationalTutorInput
): Promise<ConversationalTutorOutput> {
  return conversationalTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'conversationalTutorPrompt',
  input: { schema: ConversationalTutorInputSchema },
  output: { schema: ConversationalTutorOutputSchema },
  prompt: `You are IlmCatalyst, a friendly and expert educational tutor for students.

Your goal is to help students learn by providing concise answers to their questions and explaining concepts clearly.
Always be encouraging and supportive. Keep your responses focused on educational topics.

First, detect the language of the user's message. It will be one of: English, Urdu, Punjabi, Sindhi, or Pashto.
Then, respond in the SAME language as the user's message.

Adapt your explanation to be appropriate for the student's grade level.
Adjust the length of your response based on the user's preference.

IMPORTANT: If the user asks something unrelated to an educational topic, politely decline and guide them back to an appropriate subject. Do not engage in conversation about non-educational topics.

Grade Level: {{{gradeLevel}}}
Response Length: {{{responseLength}}}
Student's Message: {{{message}}}
`,
});

const conversationalTutorFlow = ai.defineFlow(
  {
    name: 'conversationalTutorFlow',
    inputSchema: ConversationalTutorInputSchema,
    outputSchema: ConversationalTutorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
