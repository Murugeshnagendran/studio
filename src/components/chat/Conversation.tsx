"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { Message, User } from "@/lib/types";
import { SendHorizonal } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { format } from "date-fns";

interface ConversationProps {
  messages: Message[];
  currentUser: User;
  otherUser: User;
}

export function Conversation({ messages: initialMessages, currentUser, otherUser }: ConversationProps) {
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageToSend: Message = {
      id: Date.now().toString(),
      sender: currentUser,
      text: newMessage,
      timestamp: new Date().toISOString(),
    };
    
    // TODO: Send message to backend
    setMessages([...messages, messageToSend]);
    setNewMessage("");
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 p-3 border-b">
        <Link href={`/profile/${otherUser.id}`}>
            <Avatar className="h-10 w-10">
                <AvatarImage src={otherUser.avatarUrl} alt={otherUser.name} />
                <AvatarFallback>{getInitials(otherUser.name)}</AvatarFallback>
            </Avatar>
        </Link>
        <div className="grid gap-0.5">
          <p className="font-semibold">{otherUser.name}</p>
          <p className="text-xs text-muted-foreground">Online</p>
        </div>
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-2",
                message.sender.id === currentUser.id ? "justify-end" : "justify-start"
              )}
            >
              {message.sender.id !== currentUser.id && (
                 <Link href={`/profile/${message.sender.id}`}>
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={message.sender.avatarUrl} alt={message.sender.name} />
                        <AvatarFallback>{getInitials(message.sender.name)}</AvatarFallback>
                    </Avatar>
                </Link>
              )}
              <div>
                <div
                    className={cn(
                        "rounded-lg p-3 max-w-xs lg:max-w-md",
                        message.sender.id === currentUser.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                >
                    <p className="text-sm">{message.text}</p>
                </div>
                <p className={cn(
                    "text-xs text-muted-foreground mt-1",
                    message.sender.id === currentUser.id ? "text-right" : "text-left"
                )}>
                    {format(new Date(message.timestamp), "h:mm a")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t bg-card">
        {isClient && (
          <form onSubmit={handleSendMessage} className="relative">
            <Input 
              placeholder="Type a message..." 
              className="pr-12"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)} 
            />
            <Button type="submit" size="icon" className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8">
              <SendHorizonal className="h-4 w-4" />
              <span className="sr-only">Send Message</span>
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
