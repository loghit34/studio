"use server";

import { aiResumeScore } from "@/ai/flows/ai-resume-score";
import { resumeOptimizationTips } from "@/ai/flows/ai-job-seeker-resume-optimization-tips";
import { aiCandidateRanking } from "@/ai/flows/ai-candidate-ranking";
import { generateCandidateSummary } from "@/ai/flows/ai-recruiter-candidate-summary";
import type { Job, RankedCandidate, ResumeAnalysis } from "./types";
import { MOCK_CANDIDATES } from "./data";
import { z } from "zod";

const resumeSchema = z.string().min(100, "Resume text must be at least 100 characters.");

export async function analyzeResumeAction(
  resumeText: string
): Promise<{ success: boolean; data: ResumeAnalysis | null; error: string | null }> {
  const validation = resumeSchema.safeParse(resumeText);
  if (!validation.success) {
    return { success: false, data: null, error: validation.error.flatten().formErrors[0] };
  }

  try {
    const [scoreResult, tipsResult] = await Promise.all([
      aiResumeScore({ resumeText }),
      resumeOptimizationTips({ resumeText }),
    ]);

    return { success: true, data: { score: scoreResult, tips: tipsResult }, error: null };
  } catch (e) {
    console.error(e);
    return { success: false, data: null, error: "An unexpected error occurred while analyzing the resume." };
  }
}

export async function getRankedCandidatesAction(
  job: Job
): Promise<{ success: boolean; data: RankedCandidate[] | null; error: string | null }> {
  try {
    const rankingPromises = MOCK_CANDIDATES.map(async (candidate) => {
      const result = await aiCandidateRanking({
        jobDescription: job.description,
        resume: candidate.resumeText,
      });
      return { ...candidate, rank: result.ranking, summary: result.summary };
    });

    const rankedCandidates = await Promise.all(rankingPromises);
    const sortedCandidates = rankedCandidates.sort((a, b) => b.rank - a.rank);
    
    return { success: true, data: sortedCandidates, error: null };
  } catch (e) {
    console.error(e);
    return { success: false, data: null, error: "An unexpected error occurred while ranking candidates." };
  }
}

export async function getCandidateSummaryAction(
  resumeText: string,
  jobDescription: string
): Promise<{ success: boolean; data: { summary: string } | null; error: string | null }> {
  try {
    const result = await generateCandidateSummary({ resumeText, jobDescription });
    return { success: true, data: result, error: null };
  } catch (e) {
    console.error(e);
    return { success: false, data: null, error: "An unexpected error occurred while generating the summary." };
  }
}
