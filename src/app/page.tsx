"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { v4 as uuidv4 } from 'uuid';

import type { Agent, Message, TraceStep, Language, QuizQuestion } from "@/lib/types";
import { quizQuestions } from "@/lib/mock-data";
import { runFullAgentWorkflow } from "@/app/actions";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { IlmSaathiLogo } from "@/components/icons";
import { ChatMessage } from "@/components/chat/chat-message";
import { AgentTraceView } from "@/components/chat/agent-trace-view";
import { Download, Languages, Send } from "lucide-react";
import { Progress } from "@/components/ui/progress";


const ChatFormSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [trace, setTrace] = useState<TraceStep[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  const [language, setLanguage] = useState<Language>("English");
  const [lessonStarted, setLessonStarted] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const form = useForm<z.infer<typeof ChatFormSchema>>({
    resolver: zodResolver(ChatFormSchema),
    defaultValues: { message: "" },
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (lessonStarted && currentQuestionIndex !== null) {
      const newProgress = ((currentQuestionIndex) / quizQuestions.length) * 100;
      setProgress(newProgress);
    }
  }, [currentQuestionIndex, lessonStarted]);
  
  const startLesson = () => {
    setLessonStarted(true);
    const firstQuestionIndex = 0;
    setCurrentQuestionIndex(firstQuestionIndex);
    const firstQuestion = quizQuestions[firstQuestionIndex];
    setMessages([
      {
        id: uuidv4(),
        agent: "System",
        content: `Welcome to IlmSaathi! Let's begin your learning journey. Here is your first question:`,
      },
      {
        id: uuidv4(),
        agent: "Assessment",
        content: (
          <div>
            <p className="font-bold">{firstQuestion.question}</p>
            <ul className="mt-2 list-disc list-inside">
              {firstQuestion.options.map((opt) => <li key={opt}>{opt}</li>)}
            </ul>
          </div>
        ),
      },
    ]);
    setTrace([]);
  };

  const handleFormSubmit = async (data: z.infer<typeof ChatFormSchema>) => {
    if (currentQuestionIndex === null) return;

    const userMessage: Message = {
      id: uuidv4(),
      agent: "User",
      content: data.message,
    };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();
    setIsLoading(true);

    const loadingMessage: Message = {
      id: uuidv4(),
      agent: "System",
      content: "The agents are working on your personalized lesson...",
      isLoading: true,
    };
    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const currentQuestion: QuizQuestion = quizQuestions[currentQuestionIndex];
      const result = await runFullAgentWorkflow(
        data.message,
        currentQuestion,
        language
      );
      
      setTrace(prev => [...prev, ...result.trace]);
      
      const agentResponseMessage: Message = {
        id: uuidv4(),
        agent: "Language Bridge",
        content: result.finalOutput,
      };

      const nextQuestionIndex = (currentQuestionIndex + 1);
      
      if (nextQuestionIndex >= quizQuestions.length) {
        setMessages(prev => [
          ...prev.filter(m => !m.isLoading),
          agentResponseMessage,
          {
            id: uuidv4(),
            agent: "System",
            content: "Congratulations! You have completed all the questions.",
          }
        ]);
        setProgress(100);
        setCurrentQuestionIndex(null);
        setIsLoading(false);
        return;
      }

      setCurrentQuestionIndex(nextQuestionIndex);
      const nextQuestion = quizQuestions[nextQuestionIndex];

      const nextQuestionMessages: Message[] = [
        {
          id: uuidv4(),
          agent: "System",
          content: "Great job! Here is your next lesson and question based on your progress.",
        },
        agentResponseMessage,
        {
          id: uuidv4(),
          agent: "Assessment",
          content: (
            <div>
              <p className="font-bold">{nextQuestion.question}</p>
              <ul className="mt-2 list-disc list-inside">
                {nextQuestion.options.map((opt) => <li key={opt}>{opt}</li>)}
              </ul>
            </div>
          ),
        },
      ];

      setMessages(prev => [...prev.filter(m => !m.isLoading), ...nextQuestionMessages]);
    } catch (error) {
      console.error("Agent workflow error:", error);
      const errorMessage: Message = {
        id: uuidv4(),
        agent: "System",
        content: "An error occurred. Please try again.",
      };
      setMessages(prev => [...prev.filter(m => !m.isLoading), errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    const data = JSON.stringify({
      version: '1.0',
      date: new Date().toISOString(),
      learningPack: {
        messages: messages.map(m => ({ ...m, content: typeof m.content === 'string' ? m.content : 'React Component Content' })),
        trace,
      }
    }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ilm-saathi-learning-pack-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col p-4 md:p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 flex-grow">
        <main className="lg:col-span-2 h-full flex flex-col">
          <Card className="flex-grow flex flex-col shadow-lg rounded-xl">
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <IlmSaathiLogo className="h-8 w-8 text-primary" />
                  <CardTitle className="font-headline text-2xl tracking-tight">IlmSaathi</CardTitle>
                </div>
            </CardHeader>
            <Separator />
            <CardContent className="flex-grow p-0 flex flex-col">
              <ScrollArea className="flex-grow p-4 md:p-6" ref={scrollAreaRef}>
                <div className="space-y-6">
                  {messages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                  ))}
                </div>
              </ScrollArea>
              {lessonStarted && (
                <>
                  <Separator />
                  <CardFooter className="p-4 flex-col items-start gap-2">
                     <Progress value={progress} className="w-full h-2" />
                     <p className="text-xs text-muted-foreground self-center">
                       {`Lesson Progress: ${currentQuestionIndex !== null ? currentQuestionIndex : 0} / ${quizQuestions.length}`}
                     </p>
                  </CardFooter>
                </>
              )}
              <Separator />
              <div className="p-4 bg-card rounded-b-xl">
                {lessonStarted ? (
                  currentQuestionIndex !== null ? (
                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(handleFormSubmit)}
                        className="flex items-start gap-4"
                      >
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem className="flex-grow">
                              <FormControl>
                                <Textarea
                                  placeholder="Type your answer here..."
                                  className="resize-none"
                                  {...field}
                                  disabled={isLoading}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                      e.preventDefault();
                                      form.handleSubmit(handleFormSubmit)();
                                    }
                                  }}
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <Button type="submit" size="icon" disabled={isLoading} className="rounded-full flex-shrink-0">
                          <Send className="h-5 w-5" />
                          <span className="sr-only">Send</span>
                        </Button>
                      </form>
                    </Form>
                  ) : (
                     <div className="text-center text-muted-foreground">You have completed the lesson!</div>
                  )
                ) : (
                  <div className="flex justify-center">
                    <Button onClick={startLesson} size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-lg font-bold shadow-lg transition-transform transform hover:scale-105">
                      Start Your Lesson
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </main>
        
        <aside className="lg:col-span-1 h-full flex flex-col space-y-6">
           <Card className="shadow-lg rounded-xl">
             <CardHeader>
               <CardTitle className="font-headline text-xl tracking-tight">Controls</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Languages className="h-5 w-5 text-muted-foreground" />
                  <span>Language</span>
                </div>
                <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Urdu">Urdu</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleDownload} disabled={messages.length === 0} className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download Learning Pack
              </Button>
             </CardContent>
           </Card>
           <Card className="flex-grow flex flex-col shadow-lg rounded-xl">
             <CardHeader>
               <CardTitle className="font-headline text-xl tracking-tight">Agent Trace</CardTitle>
             </CardHeader>
             <CardContent className="flex-grow p-0">
               <AgentTraceView trace={trace} />
             </CardContent>
           </Card>
        </aside>
      </div>
    </div>
  );
}
