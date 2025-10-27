"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Conversation } from "@/lib/types";
import { Search } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from 'date-fns';
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

interface ConversationListProps {
  conversations: Conversation[];
}

export function ConversationList({ conversations }: ConversationListProps) {
    const pathname = usePathname();
    const { user: currentUser } = useAuth();
    
    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search conversations..." className="pl-8" />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-1 p-2">
          {conversations.map((convo) => {
             const otherUser = convo.participants.find(p => p.id !== currentUser?.id);
             if (!otherUser) return null;

             const isActive = pathname === `/messages/${convo.id}`;
             return (
                <Link key={convo.id} href={`/messages/${convo.id}`} className={cn(
                    "flex items-center gap-3 rounded-lg p-3 text-left text-sm transition-all hover:bg-accent",
                    isActive && "bg-accent"
                )}>
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={otherUser.avatarUrl} alt={otherUser.name} />
                        <AvatarFallback>{getInitials(otherUser.name)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 truncate">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold">{otherUser.name}</p>
                            <p className="text-xs text-muted-foreground">
                                {formatDistanceToNow(new Date(convo.lastMessage.timestamp), { addSuffix: true })}
                            </p>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{convo.lastMessage.text}</p>
                    </div>
                </Link>
             )})}
        </div>
      </ScrollArea>
    </div>
  );
}
