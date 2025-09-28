'use client';

import Link from 'next/link';
import { practiceQuestions } from '@/lib/practice-questions';
import type { QuizQuestion } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, BookCopy, Download } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

export default function PracticePage() {
  const handleDownload = () => {
    const dataStr = JSON.stringify(practiceQuestions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = window.URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'practice-questions.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const questionsByConcept = practiceQuestions.reduce((acc, q) => {
    (acc[q.concept] = acc[q.concept] || []).push(q);
    return acc;
  }, {} as Record<string, QuizQuestion[]>);

  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" passHref>
                <Button variant="outline">
                    <ArrowLeft className="mr-2" />
                    Back to Home
                </Button>
            </Link>
            <Button onClick={handleDownload}>
              <Download className="mr-2" />
              Download Pack
            </Button>
          </div>
        </div>
      </header>
        <main className="flex-grow flex flex-col p-4 md:p-6 lg:p-8 overflow-auto">
        <Card className="max-w-4xl w-full mx-auto shadow-lg">
            <CardHeader>
            <div className="flex items-center gap-3">
                <BookCopy className="h-8 w-8 text-primary" />
                <div>
                <CardTitle className="font-headline text-2xl tracking-tight">Offline Practice Pack</CardTitle>
                <CardDescription>Review these pre-prepared questions or download them for offline study.</CardDescription>
                </div>
            </div>
            </CardHeader>
            <CardContent>
            <Accordion type="single" collapsible className="w-full">
                {Object.entries(questionsByConcept).map(([concept, questions]) => (
                <AccordionItem value={concept} key={concept}>
                    <AccordionTrigger className="text-lg font-semibold">{concept}</AccordionTrigger>
                    <AccordionContent>
                    <div className="space-y-6 pl-4">
                        {questions.map((q, index) => (
                        <div key={q.id} className="border-l-2 border-primary pl-4">
                            <p className="font-semibold">{index + 1}. {q.question}</p>
                            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
                            {q.options.map(opt => (
                                <li key={opt} className={cn({ 'text-green-500 font-bold': opt === q.correctAnswer })}>
                                {opt}
                                </li>
                            ))}
                            </ul>
                        </div>
                        ))}
                    </div>
                    </AccordionContent>
                </AccordionItem>
                ))}
            </Accordion>
            </CardContent>
        </Card>
        </main>
    </div>
  );
}
