"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { v4 as uuidv4 } from 'uuid';

import type { Message, Language, ChatSession } from "@/lib/types";
import { runConversationalTutor } from "@/app/actions";
import { topics } from "@/lib/mock-data";
import { saveToLocalStorage, loadFromLocalStorage } from "@/lib/utils";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { IlmSaathiLogo } from "@/components/icons";
import { ChatMessage } from "@/components/chat/chat-message";
import { AgentTraceView } from "@/components/chat/agent-trace-view";
import { ChatHistorySidebar } from "@/components/chat/chat-history-sidebar";
import { Languages, Send, BookCopy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";


const ChatFormSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

export default function Home() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<Language>("English");
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof ChatFormSchema>>({
    resolver: zodResolver(ChatFormSchema),
    defaultValues: { message: "" },
  });

  // Load sessions from local storage on initial render
  useEffect(() => {
    const savedSessions = loadFromLocalStorage<ChatSession[]>("chatSessions", []);
    setSessions(savedSessions);
    if (savedSessions.length > 0 && !activeSessionId) {
      setActiveSessionId(savedSessions[savedSessions.length - 1].id);
    }
  }, []);

  // Save sessions to local storage whenever they change
  useEffect(() => {
    if (sessions.length > 0) {
      saveToLocalStorage("chatSessions", sessions);
    }
  }, [sessions]);
  
  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [sessions, activeSessionId]);

  const activeSession = sessions.find(s => s.id === activeSessionId);

  const handleFormSubmit = async (data: z.infer<typeof ChatFormSchema>) => {
    if (!activeSession) return;

    const userMessage: Message = {
      id: uuidv4(),
      agent: "User",
      content: data.message,
    };

    const updatedMessages = [...activeSession.messages, userMessage];
    updateSession(activeSession.id, { messages: updatedMessages });

    form.reset();
    setIsLoading(true);

    const loadingMessage: Message = {
      id: uuidv4(),
      agent: "System",
      content: "IlmSaathi is thinking...",
      isLoading: true,
    };
    updateSession(activeSession.id, { messages: [...updatedMessages, loadingMessage] });

    try {
      // The `language` parameter is still passed but the AI will ignore it 
      // in favor of automatic detection based on the prompt.
      const result = await runConversationalTutor(
        data.message,
        activeSession.topic,
        language 
      );
      
      const newTrace = [...(activeSession.trace || []), ...result.trace];
      
      const agentResponseMessage: Message = {
        id: uuidv4(),
        agent: "Language Bridge",
        content: result.finalOutput,
      };

      const finalMessages = [...updatedMessages.filter(m => !m.isLoading), agentResponseMessage];
      updateSession(activeSession.id, { messages: finalMessages, trace: newTrace });

    } catch (error) {
      console.error("Agent workflow error:", error);
      const errorMessage: Message = {
        id: uuidv4(),
        agent: "System",
        content: "An error occurred. Please try again.",
      };
      const finalMessages = [...updatedMessages.filter(m => !m.isLoading), errorMessage];
      updateSession(activeSession.id, { messages: finalMessages });
      toast({
        title: "Error",
        description: "There was an error processing your request.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateSession = (sessionId: string, updates: Partial<ChatSession>) => {
    setSessions(prev =>
      prev.map(s => (s.id === sessionId ? { ...s, ...updates } : s))
    );
  };
  
  const handleTopicChange = (newTopic: string) => {
    if (activeSession) {
      updateSession(activeSession.id, { topic: newTopic });
    }
  };

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: uuidv4(),
      topic: topics[0],
      startTime: new Date().toISOString(),
      messages: [{
        id: uuidv4(),
        agent: "System",
        content: `Welcome to IlmSaathi! I am your personal learning assistant. Select a topic and ask me anything about it.`,
      }],
      trace: [],
    };
    setSessions(prev => [...prev, newSession]);
    setActiveSessionId(newSession.id);
  };
  
  const deleteSession = (sessionId: string) => {
    setSessions(prev => prev.filter(s => s.id !== sessionId));
    if (activeSessionId === sessionId) {
      const remainingSessions = sessions.filter(s => s.id !== sessionId);
      setActiveSessionId(remainingSessions.length > 0 ? remainingSessions[remainingSessions.length - 1].id : null);
    }
     // Also remove from local storage if it's the last one
    if (sessions.length === 1) {
      localStorage.removeItem("chatSessions");
    }
  };

  useEffect(() => {
    if (sessions.length === 0) {
      createNewSession();
    }
  }, [sessions.length]);


  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <ChatHistorySidebar 
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSessionSelect={setActiveSessionId}
        onNewSession={createNewSession}
        onDeleteSession={deleteSession}
      />
      <div className="flex-grow flex flex-col p-4 md:p-6 lg:p-8 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 flex-grow overflow-hidden">
          <main className="lg:col-span-2 h-full flex flex-col">
            <Card className="flex-grow flex flex-col shadow-lg rounded-xl overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center gap-3">
                    <IlmSaathiLogo className="h-8 w-8 text-primary" />
                    <CardTitle className="font-headline text-2xl tracking-tight">IlmSaathi</CardTitle>
                  </div>
              </CardHeader>
              <Separator />
              <CardContent className="flex-grow p-0 flex flex-col overflow-hidden">
                <ScrollArea className="flex-grow" viewportRef={viewportRef}>
                  <div className="p-4 md:p-6 space-y-6">
                    {activeSession?.messages.map((msg) => (
                      <ChatMessage key={msg.id} message={msg} />
                    ))}
                  </div>
                </ScrollArea>
                
                <Separator />
                <div className="p-4 bg-card rounded-b-xl">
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
                                placeholder={activeSession ? `Ask a question about ${activeSession.topic}...` : 'Select a session to start'}
                                className="resize-none"
                                {...field}
                                disabled={isLoading || !activeSession}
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
                      <Button type="submit" size="icon" disabled={isLoading || !activeSession} className="rounded-full flex-shrink-0">
                        <Send className="h-5 w-5" />
                        <span className="sr-only">Send</span>
                      </Button>
                    </form>
                  </Form>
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
                    <BookCopy className="h-5 w-5 text-muted-foreground" />
                    <span>Topic</span>
                  </div>
                  <Select value={activeSession?.topic} onValueChange={handleTopicChange} disabled={!activeSession}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select Topic" />
                    </SelectTrigger>
                    <SelectContent>
                      {topics.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Languages className="h-5 w-5 text-muted-foreground" />
                    <span>Language</span>
                  </div>
                  <Select value={language} onValueChange={(value) => setLanguage(value as Language)} disabled={!activeSession}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Urdu">Urdu</SelectItem>
                      <SelectItem value="Punjabi">Punjabi</SelectItem>
                      <SelectItem value="Sindhi">Sindhi</SelectItem>
                      <SelectItem value="Pashto">Pashto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
            <Card className="flex-grow flex flex-col shadow-lg rounded-xl">
              <CardHeader>
                <CardTitle className="font-headline text-xl tracking-tight">Agent Trace</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow p-0">
                <AgentTraceView trace={activeSession?.trace || []} />
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
