"use client";

import type { Message, Agent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Bot,
  User,
  FileQuestion,
  BookOpenText,
  Languages,
  GitFork,
  ShieldCheck,
  Loader2
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const agentDetails: Record<
  Agent,
  { icon: LucideIcon; color: string; name: string }
> = {
  User: { icon: User, color: "bg-primary text-primary-foreground", name: "You" },
  System: { icon: Bot, color: "bg-gray-500 text-white", name: "IlmSaathi System" },
  Assessment: { icon: FileQuestion, color: "bg-blue-500 text-white", name: "Assessment Agent" },
  Adaptation: { icon: GitFork, color: "bg-purple-500 text-white", name: "Adaptation Agent" },
  "Content Curation": { icon: BookOpenText, color: "bg-orange-500 text-white", name: "Content Curator" },
  "Language Bridge": { icon: Languages, color: "bg-green-500 text-white", name: "Language Bridge" },
  "Safety & Policy": { icon: ShieldCheck, color: "bg-red-500 text-white", name: "Safety Agent" },
};

export function ChatMessage({ message }: { message: Message }) {
  const { agent, content, isLoading } = message;
  const isUser = agent === "User";
  const details = agentDetails[agent];

  return (
    <div
      className={cn(
        "flex items-start gap-4",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <Avatar className="shadow">
        <AvatarFallback className={cn(details.color)}>
          <details.icon className="h-5 w-5" />
        </AvatarFallback>
      </Avatar>
      <div
        className={cn(
          "flex flex-col max-w-[80%]",
          isUser ? "items-end" : "items-start"
        )}
      >
        <div
          className={cn(
            "rounded-lg px-4 py-3 shadow-md prose prose-sm max-w-none",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-none"
              : "bg-card text-card-foreground rounded-bl-none"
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
        </div>
        <p className="text-xs text-muted-foreground mt-1">{details.name}</p>
      </div>
    </div>
  );
}
