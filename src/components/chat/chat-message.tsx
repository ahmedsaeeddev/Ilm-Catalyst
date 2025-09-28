"use client";

import type { Message, Agent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Bot,
  User,
  FileQuestion,
  BookOpenText,
  GitFork,
  ShieldCheck,
  Loader2,
  GraduationCap,
  FileText
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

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
            "rounded-xl px-4 py-3 shadow-md prose prose-sm max-w-none prose-p:my-2",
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
        </div>
        <p className="text-xs text-muted-foreground mt-1.5 px-1">{details.name}</p>
      </div>
    </div>
  );
}
