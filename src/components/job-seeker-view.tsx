"use client";

import { useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { analyzeResumeAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import type { ResumeAnalysis } from "@/lib/types";
import { MOCK_JOBS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { ProgressCircle } from "@/components/ui/progress-circle";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Lightbulb, FileText, CheckCircle2, Briefcase, MapPin, Loader2, Bot } from "lucide-react";

const AnalysisResults = ({ analysis }: { analysis: ResumeAnalysis }) => {
  return (
    <div className="grid md:grid-cols-2 gap-6 mt-8">
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="text-primary" />
            AI Resume Score
          </CardTitle>
          <CardDescription>Your resume's score based on market standards.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col items-center justify-center text-center gap-4">
          <ProgressCircle value={analysis.score.score} />
          <p className="text-sm text-muted-foreground max-w-xs">{analysis.score.overallFeedback}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="text-primary" />
            Optimization Tips
          </CardTitle>
          <CardDescription>AI-powered suggestions to improve your resume.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {analysis.tips.suggestions.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                <span className="text-sm">{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

const JobRecommendations = () => {
    return (
        <div className="mt-8">
            <h3 className="text-2xl font-headline font-semibold mb-4 flex items-center gap-2">
                <Briefcase className="text-primary" />
                Recommended Jobs For You
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_JOBS.map(job => (
                    <Card key={job.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle>{job.title}</CardTitle>
                            <CardDescription className="flex items-center gap-2 pt-1">
                                <MapPin className="h-4 w-4" /> {job.company} - {job.location}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                            </div>
                            <Button className="w-full mt-4" variant="outline">View Job</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}

export default function JobSeekerView() {
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleAnalyze = () => {
    startTransition(async () => {
      setAnalysis(null);
      const result = await analyzeResumeAction(resumeText);
      if (result.success) {
        setAnalysis(result.data);
      } else {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: result.error,
        });
      }
    });
  };

  return (
    <Card className="w-full shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Analyze Your Resume</CardTitle>
        <CardDescription>
          Paste your resume below to get an AI-powered analysis, including a
          score, optimization tips, and job recommendations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="Paste your full resume text here..."
          className="min-h-[250px] text-base"
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
        />
        <Button onClick={handleAnalyze} disabled={isPending || !resumeText} className="mt-4 w-full md:w-auto" size="lg">
          {isPending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Bot className="mr-2 h-5 w-5" />}
          {isPending ? "Analyzing..." : "Analyze with AI"}
        </Button>
        {isPending && (
            <Alert className="mt-6">
                <Bot className="h-4 w-4" />
                <AlertTitle>AI Analysis in Progress</AlertTitle>
                <AlertDescription>
                    Our AI is working hard to analyze your resume. This may take a moment.
                </AlertDescription>
            </Alert>
        )}
        {analysis && (
            <>
                <AnalysisResults analysis={analysis} />
                <JobRecommendations />
            </>
        )}
      </CardContent>
    </Card>
  );
}
