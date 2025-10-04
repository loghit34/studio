'use server';
/**
 * @fileOverview Extracts text from a file provided as a data URI.
 *
 * - extractTextFromFile - A function that extracts text from a file.
 * - FileTextExtractorInput - The input type for the extractTextFromFile function.
 * - FileTextExtractorOutput - The return type for the extractTextFromFile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FileTextExtractorInputSchema = z.object({
  fileDataUri: z
    .string()
    .describe(
      "A file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FileTextExtractorInput = z.infer<typeof FileTextExtractorInputSchema>;

const FileTextExtractorOutputSchema = z.object({
  text: z.string().describe('The extracted text content from the file.'),
});
export type FileTextExtractorOutput = z.infer<typeof FileTextExtractorOutputSchema>;

export async function extractTextFromFile(input: FileTextExtractorInput): Promise<FileTextExtractorOutput> {
  return fileTextExtractorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fileTextExtractorPrompt',
  input: {schema: FileTextExtractorInputSchema},
  output: {schema: FileTextExtractorOutputSchema},
  prompt: `You are an expert at extracting raw text from documents.
Extract all the text content from the following file.

File: {{media url=fileDataUri}}`,
});

const fileTextExtractorFlow = ai.defineFlow(
  {
    name: 'fileTextExtractorFlow',
    inputSchema: FileTextExtractorInputSchema,
    outputSchema: FileTextExtractorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
