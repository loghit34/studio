import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import JobSeekerView from '@/components/job-seeker-view';
import RecruiterView from '@/components/recruiter-view';
import { IntelliHireIcon } from '@/components/icons';
import { Briefcase, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-20 flex items-center border-b sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="flex items-center gap-3">
          <IntelliHireIcon className="h-10 w-10 text-primary" />
          <h1 className="text-3xl font-headline font-bold">IntelliHire</h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight">AI-Powered Resume Screening & Job Matching</h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              Streamline your hiring process. Find the perfect candidates, faster. Let our AI handle the heavy lifting.
            </p>
          </div>
          <Tabs defaultValue="job-seeker" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto h-12">
              <TabsTrigger value="job-seeker" className="h-full text-base gap-2 data-[state=active]:shadow-lg">
                <Users className="h-5 w-5" /> For Job Seekers
              </TabsTrigger>
              <TabsTrigger value="recruiter" className="h-full text-base gap-2 data-[state=active]:shadow-lg">
                <Briefcase className="h-5 w-5" /> For Recruiters
              </TabsTrigger>
            </TabsList>
            <TabsContent value="job-seeker" className="mt-8">
              <JobSeekerView />
            </TabsContent>
            <TabsContent value="recruiter" className="mt-8">
              <RecruiterView />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <footer className="text-center p-6 text-sm text-muted-foreground border-t">
        © {new Date().getFullYear()} IntelliHire. All rights reserved.
      </footer>
    </div>
  );
}
