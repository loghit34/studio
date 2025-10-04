"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MOCK_JOBS } from "@/lib/data";
import type { RankedCandidate } from "@/lib/types";
import { getRankedCandidatesAction, getCandidateSummaryAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Star, Loader2, Bot, FileText, Briefcase } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import CandidateDetails from "./candidate-details";
import { Skeleton } from "./ui/skeleton";

const CandidateList = ({ candidates, selectedJob }: { candidates: RankedCandidate[], selectedJob: (typeof MOCK_JOBS)[number] }) => (
    <div className="grid gap-4 mt-6">
        {candidates.map((candidate) => (
            <Card key={candidate.id} className="transition-shadow hover:shadow-md">
                <CardHeader className="grid grid-cols-[auto,1fr,auto] items-start gap-4 space-y-0">
                    <Image
                        src={candidate.avatarUrl}
                        alt={candidate.name}
                        width={64}
                        height={64}
                        className="rounded-full border"
                        data-ai-hint="person portrait"
                    />
                    <div className="space-y-1">
                        <CardTitle>{candidate.name}</CardTitle>
                        <CardDescription>{candidate.summary}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-2xl font-bold text-primary font-headline">
                        <Star className="text-amber-400 fill-amber-400" />
                        <span>{candidate.rank}</span>
                    </div>
                </CardHeader>
                <CardContent>
                    <CandidateDetailsTrigger candidate={candidate} selectedJob={selectedJob} />
                </CardContent>
            </Card>
        ))}
    </div>
);

const CandidateDetailsTrigger = ({ candidate, selectedJob }: { candidate: RankedCandidate, selectedJob: (typeof MOCK_JOBS)[number] }) => {
    const [summary, setSummary] = useState<string | null>(null);
    const [isSummaryPending, startSummaryTransition] = useTransition();
    const { toast } = useToast();

    const handleFetchSummary = () => {
        startSummaryTransition(async () => {
            const result = await getCandidateSummaryAction(candidate.resumeText, selectedJob.description);
            if(result.success) {
                setSummary(result.data!.summary);
            } else {
                toast({ variant: 'destructive', title: "Error", description: result.error });
            }
        });
    }

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline" onClick={handleFetchSummary}>
                    <FileText className="mr-2 h-4 w-4" /> View Full Summary
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
                <SheetHeader>
                    <SheetTitle className="text-2xl font-headline">AI Generated Summary</SheetTitle>
                </SheetHeader>
                <CandidateDetails 
                    candidate={candidate} 
                    summary={summary}
                    isLoading={isSummaryPending}
                />
            </SheetContent>
        </Sheet>
    );
}

const LoadingSkeleton = () => (
    <div className="grid gap-4 mt-6">
        {[...Array(3)].map((_, i) => (
            <Card key={i}>
                <CardHeader className="grid grid-cols-[auto,1fr,auto] items-start gap-4 space-y-0">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-32" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                    <Skeleton className="h-8 w-16" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-10 w-48" />
                </CardContent>
            </Card>
        ))}
    </div>
);

export default function RecruiterView() {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [rankedCandidates, setRankedCandidates] = useState<RankedCandidate[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleJobSelect = (jobId: string) => {
    setSelectedJobId(jobId);
    setRankedCandidates([]);
    const job = MOCK_JOBS.find((j) => j.id === jobId);
    if (!job) return;

    startTransition(async () => {
      const result = await getRankedCandidatesAction(job);
      if (result.success) {
        setRankedCandidates(result.data!);
      } else {
        toast({
          variant: "destructive",
          title: "Ranking Failed",
          description: result.error,
        });
      }
    });
  };

  const selectedJob = MOCK_JOBS.find(j => j.id === selectedJobId);

  return (
    <Card className="w-full shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">AI Candidate Ranking</CardTitle>
        <CardDescription>
          Select a job posting to view AI-ranked candidates based on their
          resume match.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="max-w-md">
            <Select onValueChange={handleJobSelect} disabled={isPending}>
                <SelectTrigger className="text-base h-12">
                    <SelectValue placeholder="Select a job posting..." />
                </SelectTrigger>
                <SelectContent>
                    {MOCK_JOBS.map((job) => (
                    <SelectItem key={job.id} value={job.id} className="text-base">
                        {job.title} - {job.company}
                    </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>

        {isPending && <LoadingSkeleton />}

        {!isPending && rankedCandidates.length > 0 && selectedJob && (
            <>
                <div className="mt-6 p-4 border rounded-lg bg-secondary/50">
                    <h3 className="text-lg font-semibold font-headline flex items-center gap-2">
                        <Briefcase className="h-5 w-5"/>
                        Top Candidates for {selectedJob.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {selectedJob.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                    </div>
                </div>
                <CandidateList candidates={rankedCandidates} selectedJob={selectedJob} />
            </>
        )}

        {!isPending && selectedJobId && rankedCandidates.length === 0 && (
             <div className="text-center py-12 text-muted-foreground">
                <p>No candidates found or ranked for this position yet.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
