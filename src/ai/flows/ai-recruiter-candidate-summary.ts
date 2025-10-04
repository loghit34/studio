'use server';
/**
 * @fileOverview Generates a concise summary of a candidate's resume for recruiters.
 *
 * - generateCandidateSummary - A function that generates the candidate summary.
 * - GenerateCandidateSummaryInput - The input type for the generateCandidateSummary function.
 * - GenerateCandidateSummaryOutput - The return type for the generateCandidateSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCandidateSummaryInputSchema = z.object({
  resumeText: z.string().describe('The full text content of the candidate\'s resume.'),
  jobDescription: z.string().describe('The description of the job posting.'),
});
export type GenerateCandidateSummaryInput = z.infer<typeof GenerateCandidateSummaryInputSchema>;

const GenerateCandidateSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the candidate\'s qualifications and experience, highlighting key skills and relevant experience for the job.'),
});
export type GenerateCandidateSummaryOutput = z.infer<typeof GenerateCandidateSummaryOutputSchema>;

export async function generateCandidateSummary(input: GenerateCandidateSummaryInput): Promise<GenerateCandidateSummaryOutput> {
  return generateCandidateSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCandidateSummaryPrompt',
  input: {schema: GenerateCandidateSummaryInputSchema},
  output: {schema: GenerateCandidateSummaryOutputSchema},
  prompt: `You are an AI assistant specializing in summarizing resumes for recruiters. You will receive a resume text and a job description. Your goal is to generate a concise summary (around 150 words) of the candidate's qualifications and experience, highlighting the key skills and relevant experience for the job.

Resume Text: {{{resumeText}}}

Job Description: {{{jobDescription}}}

Summary:`,
});

const generateCandidateSummaryFlow = ai.defineFlow(
  {
    name: 'generateCandidateSummaryFlow',
    inputSchema: GenerateCandidateSummaryInputSchema,
    outputSchema: GenerateCandidateSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
