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
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const agentDetails: Record<
  Agent,
  { icon: LucideIcon; color: string; name: string }
> = {
  User: { icon: User, color: "bg-primary text-primary-foreground", name: "You" },
  System: { icon: Bot, color: "bg-secondary text-secondary-foreground", name: "IlmSaathi System" },
  Assessment: { icon: FileQuestion, color: "bg-blue-500 text-white", name: "Assessment Agent" },
  Adaptation: { icon: GitFork, color: "bg-purple-500 text-white", name: "Adaptation Agent" },
  "Content Curation": { icon: BookOpenText, color: "bg-orange-500 text-white", name: "Content Curator" },
  "Language Bridge": { icon: GraduationCap, color: "bg-green-500 text-white", name: "IlmSaathi" },
  "Safety & Policy": { icon: ShieldCheck, color: "bg-red-500 text-white", name: "Safety Agent" },
};

interface ChatMessageProps {
  message: Message;
  onVisualize: (message: Message) => void;
  isVisualizing: boolean;
}

export function ChatMessage({ message, onVisualize, isVisualizing }: ChatMessageProps) {
  const { agent, content, isLoading, isVisualization } = message;
  const isUser = agent === "User";
  const details = agentDetails[agent];

  const canVisualize = agent === 'Language Bridge' && typeof content === 'string' && !isVisualization;

  return (
    <div
      className={cn(
        "flex items-start gap-3 group/message",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {!isVisualization && (
        <Avatar className="shadow-sm">
          <AvatarFallback className={cn(details.color, "font-bold")}>
            <details.icon className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "flex flex-col max-w-[85%]",
          isUser ? "items-end" : "items-start",
          isVisualization ? "w-full items-center" : ""
        )}
      >
        <div
          className={cn(
            "rounded-xl px-4 py-3 shadow-md prose prose-sm max-w-none prose-p:my-2 relative",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-none"
              : "bg-card text-card-foreground rounded-bl-none",
            isVisualization ? "bg-transparent shadow-none p-0 w-full md:w-3/4" : ""
          )}
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{content}</span>
            </div>
          ) : (
            content
          )}

          {canVisualize && (
             <div className="absolute -bottom-4 -right-4">
                <Button
                    size="icon"
                    variant="ghost"
                    className="rounded-full h-8 w-8 opacity-0 group-hover/message:opacity-100 transition-opacity"
                    onClick={() => onVisualize(message)}
                    disabled={isVisualizing}
                    title="Visualize this concept"
                >
                    {isVisualizing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <Sparkles className="h-4 w-4 text-amber-500" />
                    )}
                </Button>
            </div>
          )}

        </div>
        {!isVisualization && (
          <p className="text-xs text-muted-foreground mt-1.5 px-1">{details.name}</p>
        )}
      </div>
    </div>
  );
}
