'use server';

/**
 * @fileOverview A flow for ranking candidates based on their resume's match to a job description.
 *
 * - aiCandidateRanking - A function that ranks candidates based on resume and job description.
 * - AiCandidateRankingInput - The input type for the aiCandidateRanking function.
 * - AiCandidateRankingOutput - The return type for the aiCandidateRanking function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCandidateRankingInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The description of the job opening.'),
  resume: z
    .string()
    .describe('The resume text content of the candidate.'),
});
export type AiCandidateRankingInput = z.infer<typeof AiCandidateRankingInputSchema>;

const AiCandidateRankingOutputSchema = z.object({
  ranking: z.number().describe('The ranking of the candidate (0-100), higher is better.'),
  summary: z.string().describe('A short summary of why the candidate was ranked as such.'),
});
export type AiCandidateRankingOutput = z.infer<typeof AiCandidateRankingOutputSchema>;

export async function aiCandidateRanking(input: AiCandidateRankingInput): Promise<AiCandidateRankingOutput> {
  return aiCandidateRankingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCandidateRankingPrompt',
  input: {schema: AiCandidateRankingInputSchema},
  output: {schema: AiCandidateRankingOutputSchema},
  prompt: `You are an expert recruiter, skilled at evaluating candidates.

You will receive a job description and a resume. You must rank the candidate fit for the job on a scale of 0 to 100, and provide a short summary of your reasoning.

Job Description: {{{jobDescription}}}

Resume: {{{resume}}}

Consider the following factors:
- Skills match (50%)
- Experience match (30%)
- Resume clarity (10%)
- Education relevance (10%)`,
});

const aiCandidateRankingFlow = ai.defineFlow(
  {
    name: 'aiCandidateRankingFlow',
    inputSchema: AiCandidateRankingInputSchema,
    outputSchema: AiCandidateRankingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
