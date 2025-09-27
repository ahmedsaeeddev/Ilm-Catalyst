"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { ChatSession } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, MessageSquare, Trash2, PanelLeft } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


interface ChatHistorySidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSessionSelect: (id: string) => void;
  onNewSession: () => void;
  onDeleteSession: (id: string) => void;
}

export function ChatHistorySidebar({
  sessions,
  activeSessionId,
  onSessionSelect,
  onNewSession,
  onDeleteSession,
}: ChatHistorySidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={cn(
        "bg-muted/50 transition-all duration-300 ease-in-out flex flex-col",
        isCollapsed ? "w-14" : "w-64"
      )}
    >
      <div className="flex items-center p-2 h-16 border-b">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-9 w-9"
        >
          <PanelLeft className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-grow">
        <ScrollArea className="h-full">
            <div className="p-2 space-y-2">
                {sessions.slice().reverse().map((session) => (
                    <Button
                    key={session.id}
                    variant={session.id === activeSessionId ? 'secondary' : 'ghost'}
                    className="w-full justify-start items-center group"
                    onClick={() => onSessionSelect(session.id)}
                    >
                    <MessageSquare className="h-4 w-4 mr-2 flex-shrink-0" />
                    {!isCollapsed && (
                        <span className="truncate flex-grow text-left">
                        {session.messages[0]?.content.toString().substring(0, 25) || "New Chat"}
                        </span>
                    )}
                    
                    {!isCollapsed && (
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 opacity-0 group-hover:opacity-100 flex-shrink-0"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this chat session.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => onDeleteSession(session.id)}>
                                    Delete
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>

                    )}
                    </Button>
                ))}
            </div>
        </ScrollArea>
      </div>
      <div className="p-2 border-t">
        <Button onClick={onNewSession} className="w-full justify-start">
          <Plus className="h-4 w-4 mr-2" />
          {!isCollapsed && <span className="truncate">New Chat</span>}
        </Button>
      </div>
    </div>
  );
}
