import type { RankedCandidate } from "@/lib/types";
import { Skeleton } from "./ui/skeleton";
import { Bot, User } from "lucide-react";

interface CandidateDetailsProps {
    candidate: RankedCandidate;
    summary: string | null;
    isLoading: boolean;
}

const SummarySkeleton = () => (
    <div className="space-y-3 mt-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-3/4" />
    </div>
);

export default function CandidateDetails({ candidate, summary, isLoading }: CandidateDetailsProps) {
    return (
        <div className="py-6 space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
                <User className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold">{candidate.name}</h3>
            </div>
            
            <div className="prose prose-sm dark:prose-invert max-w-none">
                <h4 className="flex items-center gap-2 font-headline text-lg text-foreground">
                    <Bot className="h-5 w-5"/>
                    Analysis
                </h4>
                {isLoading && <SummarySkeleton />}
                {summary && <p>{summary}</p>}
                {!isLoading && !summary && <p className="text-muted-foreground">Click 'View Full Summary' to generate the AI analysis.</p>}
            </div>
        </div>
    );
}
