
'use client';
import 'regenerator-runtime/runtime';

import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation';

import type { Message, ChatSession, ResponseLength } from '@/lib/types';
import {
  runConversationalTutor,
  runAskAboutDocument,
  saveSessionToFirestore,
  loadSessionsFromFirestore,
  deleteSessionFromFirestore
} from '@/app/actions';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { IlmCatalystLogo } from '@/components/icons';
import { ChatMessage } from '@/components/chat/chat-message';
import { AgentTraceView } from '@/components/chat/agent-trace-view';
import { ChatHistorySidebar } from '@/components/chat/chat-history-sidebar';
import { Send, SlidersHorizontal, TextQuote, GraduationCap, Binary, FileUp, Paperclip, PanelLeft, Mic, MicOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/context/auth-context';
import { cn } from '@/lib/utils';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const ChatFormSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

export default function ChatPage() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [gradeLevel, setGradeLevel] = useState(8);
  const [responseLength, setResponseLength] = useState<ResponseLength>('Medium');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const router = useRouter();

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  const form = useForm<z.infer<typeof ChatFormSchema>>({
    resolver: zodResolver(ChatFormSchema),
    defaultValues: { message: '' },
  });

  useEffect(() => {
    form.setValue('message', transcript);
  }, [transcript, form]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      const fetchSessions = async () => {
        const userSessions = await loadSessionsFromFirestore(user.uid);
        setSessions(userSessions);
        if (userSessions.length > 0 && !activeSessionId) {
          setActiveSessionId(userSessions[userSessions.length - 1].id);
        } else if (userSessions.length === 0) {
          createNewSession();
        }
      };
      fetchSessions();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [sessions, activeSessionId]);

  const activeSession = sessions.find((s) => s.id === activeSessionId);

  const handleFormSubmit = async (data: z.infer<typeof ChatFormSchema>) => {
    if (!activeSession || !user) return;

    stopListening();

    const userMessage: Message = {
      id: uuidv4(),
      agent: 'User',
      content: data.message,
    };
    
    form.reset();

    const currentMessages = activeSession.messages || [];

    const loadingMessage: Message = {
      id: uuidv4(),
      agent: 'System',
      content: 'IlmCatalyst is thinking...',
      isLoading: true,
    };
    
    updateSession(activeSession.id, {
        messages: [...currentMessages, userMessage, loadingMessage],
    });

    setIsLoading(true);
    
    try {
      let result;
      if (activeSession.document) {
        result = await runAskAboutDocument(
          activeSession.document.dataUri,
          data.message
        );
      } else {
        result = await runConversationalTutor(
          data.message,
          gradeLevel,
          responseLength
        );
      }

      const newTrace = [...(activeSession.trace || []), ...result.trace];

      const agentResponseMessage: Message = {
        id: uuidv4(),
        agent: activeSession.document ? 'Document Q&A' : 'Language Bridge',
        content: result.finalOutput,
      };
      
      const finalMessages = [...currentMessages, userMessage, agentResponseMessage];

      updateSession(activeSession.id, {
        messages: finalMessages,
        trace: newTrace,
      });

    } catch (error) {
      console.error('Agent workflow error:', error);
      const errorMessage: Message = {
        id: uuidv4(),
        agent: 'System',
        content: 'An error occurred. Please try again.',
      };
      const finalMessages = [...currentMessages, userMessage, errorMessage];
      updateSession(activeSession.id, { messages: finalMessages });
      toast({
        title: 'Error',
        description: 'There was an error processing your request.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && activeSessionId && user) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        const updatedSession = { document: { name: file.name, dataUri } };
        updateSession(activeSessionId, updatedSession);

        const systemMessage: Message = {
          id: uuidv4(),
          agent: 'System',
          content: `Attached document: "${file.name}". You can now ask questions about it.`,
        };
        
        updateSession(activeSessionId, {
            messages: [...(activeSession?.messages || []), systemMessage],
        });

        toast({
          title: 'Document Uploaded',
          description: `${file.name} is ready. You can start asking questions.`,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const updateSession = (sessionId: string, updates: Partial<ChatSession>) => {
    let updatedSession: ChatSession | undefined;
    const newSessions = sessions.map((s) => {
      if (s.id === sessionId) {
        // Ensure messages are always an array, even if updates.messages is undefined
        const newMessages = updates.messages || s.messages;
        // Filter out loading messages if new messages are being set
        const filteredMessages = updates.messages 
            ? newMessages.filter(m => !m.isLoading) 
            : newMessages;

        updatedSession = { ...s, ...updates, id: sessionId, messages: filteredMessages };
        
        if (updates.messages) {
            // If new messages are being added, include them all
            updatedSession.messages = updates.messages;
        }

        return updatedSession;
      }
      return s;
    });

    setSessions(newSessions);

    if (updatedSession && user) {
      // Create a version of the session for Firestore without loading messages
      const sessionToSave = {
        ...updatedSession,
        messages: updatedSession.messages.filter(m => !m.isLoading),
      };
      saveSessionToFirestore(user.uid, sessionToSave);
    }
  };
  
  const createNewSession = () => {
    if (!user) return;
    const newSession: ChatSession = {
      id: uuidv4(),
      userId: user.uid,
      startTime: new Date().toISOString(),
      messages: [
        {
          id: uuidv4(),
          agent: 'System',
          content: `Welcome to IlmCatalyst! I am your personal learning assistant. Ask me anything, or upload a document to get started.`,
        },
      ],
      trace: [],
    };
    setSessions((prev) => [...prev, newSession]);
    setActiveSessionId(newSession.id);
    saveSessionToFirestore(user.uid, newSession);
  };

  const deleteSession = async (sessionId: string) => {
    if (!user) return;
    const remainingSessions = sessions.filter((s) => s.id !== sessionId);
    setSessions(remainingSessions);
    
    if (activeSessionId === sessionId) {
      if (remainingSessions.length > 0) {
        setActiveSessionId(remainingSessions[remainingSessions.length - 1].id);
      } else {
        createNewSession();
      }
    }
    await deleteSessionFromFirestore(user.uid, sessionId);
  };

  const startListening = () => SpeechRecognition.startListening({ continuous: true, language: 'en-US' });
  const stopListening = () => {
    SpeechRecognition.stopListening();
    if(transcript) {
        form.setValue('message', transcript);
        form.handleSubmit(handleFormSubmit)();
    }
    resetTranscript();
  };

  if (loading || !user) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <ChatHistorySidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSessionSelect={(id) => {
          setActiveSessionId(id);
          setIsMobileSidebarOpen(false);
        }}
        onNewSession={() => {
          createNewSession();
          setIsMobileSidebarOpen(false);
        }}
        onDeleteSession={deleteSession}
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileSidebarOpen}
        onMobileToggle={setIsMobileSidebarOpen}
      />
       <div className="flex-grow flex flex-col p-2 md:p-4 lg:p-6 overflow-hidden">
        <main className="h-full flex flex-col">
          <Card className="flex-grow flex flex-col shadow-lg rounded-xl overflow-hidden">
             <CardHeader className="flex flex-row items-center justify-between p-4 md:p-6">
               <div className="flex items-center gap-3">
                 <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMobileSidebarOpen(true)}>
                    <PanelLeft className="h-5 w-5" />
                 </Button>
                <div className="hidden md:flex items-center gap-3">
                  <IlmCatalystLogo className="h-10 w-10" />
                  <CardTitle className="font-headline text-xl md:text-2xl tracking-tight">
                    IlmCatalyst
                  </CardTitle>
                </div>
               </div>
              <div className="flex items-center gap-2">
                {activeSession?.document && (
                  <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                    <Paperclip className="h-4 w-4" />
                    <span className="truncate max-w-[100px] sm:max-w-xs">
                      {activeSession.document.name}
                    </span>
                  </div>
                )}
                 <div className="flex items-center gap-1 md:gap-2">
                    <Dialog>
                        <DialogTrigger asChild>
                        <Button
                            size="icon"
                            variant="secondary"
                            className="rounded-full shadow-lg h-9 w-9"
                        >
                            <SlidersHorizontal className="h-4 w-4" />
                        </Button>
                        </DialogTrigger>
                        <DialogContent>
                        <DialogHeader>
                            <DialogTitle className="font-headline text-xl tracking-tight flex items-center gap-2">
                            <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
                            Controls
                            </DialogTitle>
                            <CardDescription>
                            Adjust the AI's behavior to your needs.
                            </CardDescription>
                        </DialogHeader>
                        <div className="space-y-6 pt-4">
                            <div className="space-y-2">
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept=".pdf"
                                disabled={!activeSession}
                            />
                            <Button
                                onClick={() => fileInputRef.current?.click()}
                                disabled={!activeSession}
                                className="w-full"
                            >
                                <FileUp className="mr-2 h-5 w-5" />
                                Upload PDF
                            </Button>
                            </div>
                            <div className="space-y-2">
                            <Label
                                htmlFor="grade-level"
                                className="flex items-center gap-2 text-sm font-medium"
                            >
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
                                disabled={!activeSession || !!activeSession.document}
                            />
                            </div>
                            <div className="space-y-3">
                            <Label className="flex items-center gap-2 text-sm font-medium">
                                <TextQuote className="h-5 w-5 text-muted-foreground" />
                                <span>Response Length</span>
                            </Label>
                            <RadioGroup
                                value={responseLength}
                                onValueChange={(value) =>
                                setResponseLength(value as ResponseLength)
                                }
                                className="flex items-center space-x-4"
                                disabled={!activeSession || !!activeSession.document}
                            >
                                <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Short" id="short" />
                                <Label htmlFor="short" className="font-normal">
                                    Short
                                </Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Medium" id="medium" />
                                <Label htmlFor="medium" className="font-normal">
                                    Medium
                                </Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Detailed" id="detailed" />
                                <Label htmlFor="detailed" className="font-normal">
                                    Detailed
                                </Label>
                                </div>
                            </RadioGroup>
                            </div>
                        </div>
                        </DialogContent>
                    </Dialog>

                    <Dialog>
                        <DialogTrigger asChild>
                        <Button
                            size="icon"
                            variant="secondary"
                            className="rounded-full shadow-lg h-9 w-9"
                        >
                            <Binary className="h-4 w-4" />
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
            </CardHeader>
            <Separator />
            <CardContent className="flex-1 p-0 flex flex-col overflow-hidden">
              <ScrollArea className="flex-grow p-4 md:p-6" viewportRef={viewportRef}>
                <div className="space-y-6">
                  {activeSession?.messages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                  ))}
                </div>
              </ScrollArea>
              <div className="p-4 bg-card rounded-b-xl border-t mt-auto">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(handleFormSubmit)}
                    className="flex items-start gap-2"
                  >
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem className="flex-grow">
                          <FormControl>
                            <Textarea
                              placeholder={
                                listening 
                                  ? 'Listening...' 
                                  : activeSession?.document
                                  ? `Ask about ${activeSession.document.name}...`
                                  : 'Ask an educational question...'
                              }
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
                     {browserSupportsSpeechRecognition && (
                        <Button
                            type="button"
                            size="icon"
                            onClick={listening ? stopListening : startListening}
                            disabled={isLoading || !activeSession}
                            className={cn(
                                "rounded-full flex-shrink-0",
                                listening && "bg-destructive hover:bg-destructive/90"
                            )}
                        >
                            {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                            <span className="sr-only">{listening ? 'Stop Listening' : 'Start Listening'}</span>
                        </Button>
                    )}
                    <Button
                      type="submit"
                      size="icon"
                      disabled={isLoading || !activeSession}
                      className="rounded-full flex-shrink-0"
                    >
                      <Send className="h-5 w-5" />
                      <span className="sr-only">Send</span>
                    </Button>
                  </form>
                </Form>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

    