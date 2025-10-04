'use server';

/**
 * @fileOverview AI-powered job recommendation flow.
 *
 * This file contains the job recommendation flow that suggests best-fit jobs to job seekers
 * by matching their resume content with job descriptions using similarity algorithms.
 *
 * @module ai-job-recommendation
 *
 * @interface JobRecommendationInput - Defines the input for the job recommendation flow, including the resume content.
 * @interface JobRecommendationOutput - Defines the output of the job recommendation flow, providing a list of job recommendations.
 * @function getJobRecommendations - An exported function that calls the jobRecommendationFlow with the provided input.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobRecommendationInputSchema = z.object({
  resumeContent: z
    .string()
    .describe('The content of the resume to be used for job recommendations.'),
});
export type JobRecommendationInput = z.infer<typeof JobRecommendationInputSchema>;

const JobRecommendationOutputSchema = z.object({
  jobRecommendations: z
    .array(z.string())
    .describe('A list of job recommendations based on the resume content.'),
});
export type JobRecommendationOutput = z.infer<typeof JobRecommendationOutputSchema>;

export async function getJobRecommendations(input: JobRecommendationInput): Promise<JobRecommendationOutput> {
  return jobRecommendationFlow(input);
}

const jobRecommendationPrompt = ai.definePrompt({
  name: 'jobRecommendationPrompt',
  input: {schema: JobRecommendationInputSchema},
  output: {schema: JobRecommendationOutputSchema},
  prompt: `You are an AI job recommendation agent. Given the content of a resume, you will provide a list of job recommendations.

Resume Content: {{{resumeContent}}}

Provide a list of job recommendations:`,
});

const jobRecommendationFlow = ai.defineFlow(
  {
    name: 'jobRecommendationFlow',
    inputSchema: JobRecommendationInputSchema,
    outputSchema: JobRecommendationOutputSchema,
  },
  async input => {
    const {output} = await jobRecommendationPrompt(input);
    return output!;
  }
);
