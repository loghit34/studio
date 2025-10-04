import type { AiResumeScoreOutput } from "@/ai/flows/ai-resume-score";
import type { ResumeOptimizationTipsOutput } from "@/ai/flows/ai-job-seeker-resume-optimization-tips";

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  skills: string[];
};

export type Candidate = {
  id: string;
  name: string;
  avatarUrl: string;
  resumeText: string;
};

export type RankedCandidate = Candidate & {
  rank: number;
  summary: string;
};

export type ResumeAnalysis = {
  score: AiResumeScoreOutput;
  tips: ResumeOptimizationTipsOutput;
}
