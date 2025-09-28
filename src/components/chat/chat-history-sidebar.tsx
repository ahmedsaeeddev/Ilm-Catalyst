
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ChatSession } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, MessageSquare, Trash2, PanelLeft, Settings, LogOut, User as UserIcon, BrainCircuit, Flame, BookCopy, PanelRight } from 'lucide-react';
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
} from "@/components/ui/alert-dialog";
import { useAuth } from '@/context/auth-context';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { UserSettingsDialog } from './user-settings-dialog';
import { ThemeToggle } from './theme-toggle';
import { Sheet, SheetContent } from '../ui/sheet';

interface ChatHistorySidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSessionSelect: (id: string) => void;
  onNewSession: () => void;
  onDeleteSession: (id: string) => void;
  isCollapsed: boolean;
  onToggle: () => void;
  isMobileOpen: boolean;
  onMobileToggle: (open: boolean) => void;
}

function SidebarContent({
  sessions,
  activeSessionId,
  onSessionSelect,
  onNewSession,
  onDeleteSession,
  isCollapsed,
  onToggle,
}: Omit<ChatHistorySidebarProps, 'isMobileOpen' | 'onMobileToggle'| 'className'>) {
  const { user, logout, userProfile } = useAuth();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <>
      <UserSettingsDialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
      <div className="flex flex-col h-full bg-muted/50">
        <div className="flex items-center justify-between p-2 h-16 border-b">
          {!isCollapsed && <ThemeToggle />}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className={cn("h-9 w-9", isCollapsed ? "mx-auto" : "hidden md:flex")}
          >
            {isCollapsed ? <PanelRight className="h-5 w-5" /> : <PanelLeft className="h-5 w-5" />}
          </Button>
        </div>

        <div className="flex-grow">
          <ScrollArea className="h-full">
            <div className="p-2 space-y-1">
                <Link href="/practice" passHref>
                   <Button variant="ghost" className="w-full justify-start">
                     <BookCopy className="h-4 w-4 mr-2 flex-shrink-0" />
                     {!isCollapsed && <span className="truncate">Practice</span>}
                   </Button>
                </Link>
                <Link href="/quiz-wiz" passHref>
                   <Button variant="ghost" className="w-full justify-start">
                     <BrainCircuit className="h-4 w-4 mr-2 flex-shrink-0" />
                     {!isCollapsed && <span className="truncate">Quiz Wiz</span>}
                   </Button>
                </Link>
            </div>
              <div className="p-2 space-y-2">
                  {sessions.slice().reverse().map((session) => (
                      <div key={session.id} className="relative group">
                        <Button
                        variant={session.id === activeSessionId ? 'secondary' : 'ghost'}
                        className="w-full justify-start items-center"
                        onClick={() => onSessionSelect(session.id)}
                        >
                          <MessageSquare className="h-4 w-4 mr-2 flex-shrink-0" />
                          {!isCollapsed && (
                              <span className="truncate flex-grow text-left">
                              {session.messages.find(m => m.agent === 'User')?.content.toString().substring(0, 25) || session.messages[0]?.content.toString().substring(0, 25) || "New Chat"}
                              </span>
                          )}
                        </Button>
                        {!isCollapsed && (
                            <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                      <Button
                                          variant="ghost"
                                          size="icon"
                                          className="absolute top-1/2 -translate-y-1/2 right-1 h-6 w-6 opacity-0 group-hover:opacity-100"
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
                      </div>
                  ))}
              </div>
          </ScrollArea>
        </div>
        <div className="p-2 border-t">
          <Button onClick={onNewSession} className="w-full justify-start">
            <Plus className="h-4 w-4 mr-2" />
            {!isCollapsed && <span className="truncate">New Chat</span>}
          </Button>

          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" className="w-full justify-start items-center gap-2 mt-2">
                    <Avatar className="h-7 w-7">
                        <AvatarImage src={user.photoURL || undefined} alt={user.displayName || user.email || 'User'} />
                        <AvatarFallback>
                            <UserIcon className="h-4 w-4" />
                        </AvatarFallback>
                    </Avatar>
                    {!isCollapsed && <span className="truncate">{user.displayName || user.email}</span>}
                 </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mb-2" side={isCollapsed ? "right" : "top"} align="start">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                 <DropdownMenuItem disabled>
                  <Flame className="mr-2 h-4 w-4" />
                  <span>Streak: {userProfile?.streak ?? 0} days</span>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setIsSettingsOpen(true)}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

        </div>
      </div>
    </>
  );
}

export function ChatHistorySidebar(props: ChatHistorySidebarProps) {
  const { isMobileOpen, onMobileToggle, isCollapsed, ...desktopProps } = props;

  const sidebarContentProps = {
    ...desktopProps,
    isCollapsed: isCollapsed,
  };
  
  const mobileSheetProps = {
    ...desktopProps,
    isCollapsed: false,
    onToggle: () => onMobileToggle(false),
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={cn(
        "hidden md:block transition-all duration-300 ease-in-out",
        isCollapsed ? "w-14" : "w-64"
      )}>
        <SidebarContent {...sidebarContentProps} />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={onMobileToggle}>
        <SheetContent side="left" className="p-0 w-64">
          <SidebarContent {...mobileSheetProps} />
        </SheetContent>
      </Sheet>
    </>
  );
}
