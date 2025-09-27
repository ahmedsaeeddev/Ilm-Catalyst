
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { v4 as uuidv4 } from 'uuid';

import type { Message, ChatSession, ResponseLength } from "@/lib/types";
import { runConversationalTutor, runImageGeneration } from "@/app/actions";
import { topics } from "@/lib/mock-data";
import { saveToLocalStorage, loadFromLocalStorage } from "@/lib/utils";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import { Send, BookCopy, SlidersHorizontal, TextQuote, GraduationCap, Binary, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ChatFormSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

export default function Home() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [gradeLevel, setGradeLevel] = useState(8);
  const [responseLength, setResponseLength] = useState<ResponseLength>('Medium');
  const [visualizingMessageId, setVisualizingMessageId] = useState<string | null>(null);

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
  }, [activeSessionId]);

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

  const handleVisualize = async (message: Message) => {
    if (typeof message.content !== 'string' || !activeSession) return;
    
    setVisualizingMessageId(message.id);
    try {
      const imageUrl = await runImageGeneration(message.content);
      const imageMessage: Message = {
        id: uuidv4(),
        agent: 'System',
        content: <img src={imageUrl} alt="Generated concept visualization" className="rounded-md" />,
        isVisualization: true,
        relatedTo: message.id
      }
      
      const messageIndex = activeSession.messages.findIndex(m => m.id === message.id);
      const newMessages = [...activeSession.messages];
      newMessages.splice(messageIndex + 1, 0, imageMessage);
      updateSession(activeSession.id, { messages: newMessages });

    } catch (error) {
      console.error("Image generation error:", error);
      toast({
        title: "Visualization Failed",
        description: "Could not generate an image for this concept. Please try again.",
        variant: "destructive",
      });
    } finally {
      setVisualizingMessageId(null);
    }
  };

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
      const result = await runConversationalTutor(
        data.message,
        activeSession.topic,
        gradeLevel,
        responseLength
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
      <div className="flex-grow flex flex-col p-4 md:p-6 lg:p-8 overflow-hidden relative">
          <main className="h-full flex flex-col">
            <Card className="flex-grow flex flex-col shadow-lg rounded-xl overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center gap-3">
                    <IlmSaathiLogo className="h-8 w-8 text-primary" />
                    <CardTitle className="font-headline text-2xl tracking-tight">IlmSaathi</CardTitle>
                  </div>
              </CardHeader>
              <Separator />
              <CardContent className="flex-1 p-0 flex flex-col overflow-hidden">
                <ScrollArea className="flex-grow p-4 md:p-6" viewportRef={viewportRef}>
                  <div className="space-y-6">
                    {activeSession?.messages.map((msg) => (
                      <ChatMessage 
                        key={msg.id} 
                        message={msg}
                        onVisualize={handleVisualize}
                        isVisualizing={visualizingMessageId === msg.id}
                      />
                    ))}
                  </div>
                </ScrollArea>
                <div className="p-4 bg-card rounded-b-xl border-t mt-auto">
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

          <div className="absolute bottom-24 right-8 flex flex-col gap-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="icon" variant="secondary" className="rounded-full shadow-lg h-14 w-14">
                  <SlidersHorizontal />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="font-headline text-xl tracking-tight flex items-center gap-2">
                    <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
                    Controls
                  </DialogTitle>
                  <CardDescription>Adjust the AI's behavior to your needs.</CardDescription>
                </DialogHeader>
                <div className="space-y-6 pt-4">
                  <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                        <BookCopy className="h-5 w-5 text-muted-foreground" />
                        <span>Topic</span>
                      </Label>
                      <Select value={activeSession?.topic} onValueChange={handleTopicChange} disabled={!activeSession}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Topic" />
                        </SelectTrigger>
                        <SelectContent>
                          {topics.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="grade-level" className="flex items-center gap-2 text-sm font-medium">
                          <GraduationCap className="h-5 w-5 text-muted-foreground" />
                          <span>Grade Level: {gradeLevel}</span>
                      </Label>
                      <Slider
                          id="grade-level"
                          min={1}
                          max={12}
                          step={1}
                          value={[gradeLevel]}
                          onValueChange={(value) => setGradeLevel(value[0])}
                          disabled={!activeSession}
                      />
                  </div>
                  <div className="space-y-3">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                          <TextQuote className="h-5 w-5 text-muted-foreground" />
                          <span>Response Length</span>
                      </Label>
                      <RadioGroup 
                          value={responseLength}
                          onValueChange={(value) => setResponseLength(value as ResponseLength)}
                          className="flex items-center space-x-4"
                          disabled={!activeSession}>
                          <div className="flex items-center space-x-2">
                              <RadioGroupItem value="Short" id="short" />
                              <Label htmlFor="short" className="font-normal">Short</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                              <RadioGroupItem value="Medium" id="medium" />
                              <Label htmlFor="medium" className="font-normal">Medium</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                              <RadioGroupItem value="Detailed" id="detailed" />
                              <Label htmlFor="detailed" className="font-normal">Detailed</Label>
                          </div>
                      </RadioGroup>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button size="icon" variant="secondary" className="rounded-full shadow-lg h-14 w-14">
                  <Binary />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
                <DialogHeader>
                  <DialogTitle className="font-headline text-xl tracking-tight flex items-center gap-2">
                    <Binary className="h-5 w-5 text-muted-foreground" />
                    Agent Trace
                  </DialogTitle>
                </DialogHeader>
                <div className="flex-grow overflow-hidden -mx-6 px-0">
                  <AgentTraceView trace={activeSession?.trace || []} />
                </div>
              </DialogContent>
            </Dialog>
          </div>
      </div>
    </div>
  );
}
