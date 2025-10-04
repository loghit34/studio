'use server';
/**
 * @fileOverview Provides AI-driven suggestions to job seekers for improving their resumes.
 *
 * - resumeOptimizationTips - A function that provides resume optimization tips.
 * - ResumeOptimizationTipsInput - The input type for the resumeOptimizationTips function.
 * - ResumeOptimizationTipsOutput - The return type for the resumeOptimizationTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeOptimizationTipsInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume.'),
  jobDescription: z.string().optional().describe('Optional job description to tailor the resume for.'),
});
export type ResumeOptimizationTipsInput = z.infer<typeof ResumeOptimizationTipsInputSchema>;

const ResumeOptimizationTipsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of actionable suggestions for improving the resume.'),
});
export type ResumeOptimizationTipsOutput = z.infer<typeof ResumeOptimizationTipsOutputSchema>;

export async function resumeOptimizationTips(input: ResumeOptimizationTipsInput): Promise<ResumeOptimizationTipsOutput> {
  return resumeOptimizationTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resumeOptimizationTipsPrompt',
  input: {schema: ResumeOptimizationTipsInputSchema},
  output: {schema: ResumeOptimizationTipsOutputSchema},
  prompt: `You are an AI resume optimization expert. Provide actionable suggestions for improving the resume. Focus on clarity, skill relevance, and overall structure.

  Resume Text:
  {{resumeText}}

  {% if jobDescription %}
  Tailor the resume for the following job description:
  {{jobDescription}}
  {% endif %}

  Suggestions:
  `, 
});

const resumeOptimizationTipsFlow = ai.defineFlow(
  {
    name: 'resumeOptimizationTipsFlow',
    inputSchema: ResumeOptimizationTipsInputSchema,
    outputSchema: ResumeOptimizationTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
