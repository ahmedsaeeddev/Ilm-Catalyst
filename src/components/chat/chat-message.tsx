
"use client";

import type { Message, Agent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Bot,
  User,
  FileQuestion,
  BookOpenText,
  GitFork,
  ShieldCheck,
  Loader2,
  GraduationCap,
  FileText,
  Volume2,
  Play,
  Pause
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { runTextToSpeech } from "@/app/actions";

const agentDetails: Record<
  Agent,
  { icon: LucideIcon; color: string; name: string }
> = {
  User: { icon: User, color: "bg-primary text-primary-foreground", name: "You" },
  System: { icon: Bot, color: "bg-secondary text-secondary-foreground", name: "IlmCatalyst System" },
  Assessment: { icon: FileQuestion, color: "bg-blue-500 text-white", name: "Assessment Agent" },
  Adaptation: { icon: GitFork, color: "bg-purple-500 text-white", name: "Adaptation Agent" },
  "Content Curation": { icon: BookOpenText, color: "bg-orange-500 text-white", name: "Content Curator" },
  "Language Bridge": { icon: GraduationCap, color: "bg-green-500 text-white", name: "IlmCatalyst" },
  "Safety & Policy": { icon: ShieldCheck, color: "bg-red-500 text-white", name: "Safety Agent" },
  "Document Q&A": { icon: FileText, color: "bg-teal-500 text-white", name: "Document Assistant" },
};

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const { agent, content, isLoading } = message;
  const isUser = agent === "User";
  const details = agentDetails[agent];
  const isAiAgent = !isUser && agent !== 'System';

  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const onEnded = () => setIsPlaying(false);
      audio.addEventListener('ended', onEnded);
      return () => {
        audio.removeEventListener('ended', onEnded);
      };
    }
  }, [audioUrl]);

  const handlePlayPause = async () => {
    if (typeof content !== 'string') return;

    if (audioUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else {
      setIsGeneratingAudio(true);
      try {
        const dataUri = await runTextToSpeech(content);
        setAudioUrl(dataUri);
      } catch (error) {
        console.error("TTS error:", error);
      } finally {
        setIsGeneratingAudio(false);
      }
    }
  };

  useEffect(() => {
    if (audioUrl && audioRef.current) {
        audioRef.current.play();
        setIsPlaying(true);
    }
  }, [audioUrl]);


  return (
    <div
      className={cn(
        "flex items-start gap-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <Avatar className="shadow-sm">
        <AvatarFallback className={cn(details.color, "font-bold")}>
          <details.icon className="h-5 w-5" />
        </AvatarFallback>
      </Avatar>
      <div
        className={cn(
          "flex flex-col max-w-[85%]",
          isUser ? "items-end" : "items-start",
        )}
      >
        <div
          className={cn(
            "relative group rounded-xl px-4 py-3 shadow-md prose prose-sm max-w-none prose-p:my-2",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-none"
              : "bg-card text-card-foreground rounded-bl-none",
          )}
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{content}</span>
            </div>
          ) : (
            <div className="prose-p:whitespace-pre-wrap">{content}</div>
          )}

          {isAiAgent && typeof content === 'string' && (
            <div className="absolute -bottom-4 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 rounded-full"
                    onClick={handlePlayPause}
                    disabled={isGeneratingAudio}
                >
                    {isGeneratingAudio ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : isPlaying ? (
                        <Pause className="h-4 w-4" />
                    ) : (
                        <Play className="h-4 w-4" />
                    )}
                </Button>
            </div>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-1.5 px-1">{details.name}</p>
      </div>

       {audioUrl && (
          <audio ref={audioRef} src={audioUrl} className="hidden" />
      )}
    </div>
  );
}
