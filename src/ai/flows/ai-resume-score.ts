'use server';

/**
 * @fileOverview Provides an AI-driven resume scoring flow.
 *
 * - aiResumeScore - A function that handles the resume scoring process.
 * - AiResumeScoreInput - The input type for the aiResumeScore function.
 * - AiResumeScoreOutput - The return type for the aiResumeScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiResumeScoreInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be scored.'),
});
export type AiResumeScoreInput = z.infer<typeof AiResumeScoreInputSchema>;

const AiResumeScoreOutputSchema = z.object({
  score: z
    .number()
    .describe(
      'A score between 0 and 100 representing the overall quality of the resume.'
    ),
  clarityFeedback: z
    .string()
    .describe('Feedback on the clarity and readability of the resume.'),
  skillRelevanceFeedback: z
    .string()
    .describe('Feedback on the relevance of skills listed in the resume.'),
  overallFeedback: z
    .string()
    .describe('Overall feedback and suggestions for improving the resume.'),
});
export type AiResumeScoreOutput = z.infer<typeof AiResumeScoreOutputSchema>;

export async function aiResumeScore(input: AiResumeScoreInput): Promise<AiResumeScoreOutput> {
  return aiResumeScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiResumeScorePrompt',
  input: {schema: AiResumeScoreInputSchema},
  output: {schema: AiResumeScoreOutputSchema},
  prompt: `You are an AI resume expert. Analyze the following resume text and provide a score from 0 to 100, as well as feedback on clarity, skill relevance, and overall quality.

Resume Text: {{{resumeText}}}

Consider these factors when scoring:
* Skill match (50%): Does the resume highlight relevant skills?
* Experience match (30%): Does the resume showcase relevant experience?
* Resume clarity (10%): Is the resume well-organized and easy to read?
* Education relevance (10%): Is the education relevant to general job market standards?

Ensure that the score is an integer, and the feedback is clear, concise, and actionable.
`,
});

const aiResumeScoreFlow = ai.defineFlow(
  {
    name: 'aiResumeScoreFlow',
    inputSchema: AiResumeScoreInputSchema,
    outputSchema: AiResumeScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
