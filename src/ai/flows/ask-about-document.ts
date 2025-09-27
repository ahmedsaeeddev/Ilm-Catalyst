'use server';
/**
 * @fileOverview Answers questions about a document.
 *
 * - askAboutDocument - A function that handles asking questions about a document.
 * - AskAboutDocumentInput - The input type for the askAboutDocument function.
 * - AskAboutDocumentOutput - The return type for the askAboutDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskAboutDocumentInputSchema = z.object({
  docUri: z.string().describe('The data URI of the document to ask about.'),
  question: z.string().describe('The question to ask about the document.'),
});
export type AskAboutDocumentInput = z.infer<typeof AskAboutDocumentInputSchema>;

const AskAboutDocumentOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AskAboutDocumentOutput = z.infer<
  typeof AskAboutDocumentOutputSchema
>;

export async function askAboutDocument(
  input: AskAboutDocumentInput
): Promise<AskAboutDocumentOutput> {
  return askAboutDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askAboutDocumentPrompt',
  input: {schema: AskAboutDocumentInputSchema},
  output: {schema: AskAboutDocumentOutputSchema},
  prompt: `You are an expert at answering questions about documents.
You will be given a document and a question.
Provide a clear and concise answer to the question based on the document's content.

Document:
{{media url=docUri}}

Question: {{{question}}}
`,
});

const askAboutDocumentFlow = ai.defineFlow(
  {
    name: 'askAboutDocumentFlow',
    inputSchema: AskAboutDocumentInputSchema,
    outputSchema: AskAboutDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
