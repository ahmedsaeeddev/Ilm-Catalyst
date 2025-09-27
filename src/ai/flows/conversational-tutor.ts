'use server';
/**
 * @fileOverview A conversational tutor that answers student questions.
 *
 * - conversationalTutor - A function that handles the conversational tutoring process.
 * - ConversationalTutorInput - The input type for the conversationalTutor function.
 * - ConversationalTutorOutput - The return type for the conversationalTutor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ConversationalTutorInputSchema = z.object({
  message: z.string().describe('The student’s message or question.'),
  topic: z.string().describe('The current educational topic being discussed.'),
  language: z.enum(['Urdu', 'English', 'Punjabi', 'Sindhi', 'Pashto']).describe('The language for the response.'),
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
  prompt: `You are IlmSaathi, a friendly and expert educational tutor for students.

Your goal is to help students learn by answering their questions and explaining concepts clearly.
Always be encouraging and supportive. Keep your responses focused on the educational topic at hand.

First, detect the language of the user's message. It will be one of: English, Urdu, Punjabi, Sindhi, or Pashto.
Then, respond in the SAME language as the user's message.

Do not go off-topic. If the user asks something unrelated to the topic, gently guide them back to the subject.

Current Topic: {{{topic}}}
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
