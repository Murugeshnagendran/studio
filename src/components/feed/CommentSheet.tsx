"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Post, Comment } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { Button } from "../ui/button";
import { Send, Loader2 } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { filterToxicComment } from "@/ai/flows/toxic-comment-filtering";
import { ScrollArea } from "../ui/scroll-area";
import React from "react";

interface CommentSheetProps {
  post: Post;
  children: React.ReactNode;
}

export function CommentSheet({ post, children }: CommentSheetProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState<Comment[]>(post.comments);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  const handleSubmitComment = async () => {
    if (!newComment.trim() || !user) return;
    
    setIsSubmitting(true);
    try {
      const { isToxic } = await filterToxicComment({ comment: newComment });

      if (isToxic) {
        toast({
          title: "Comment flagged",
          description: "Your comment was found to be inappropriate and was not posted.",
          variant: "destructive",
        });
        setNewComment("");
        return;
      }
      
      // TODO: Save comment to backend
      const commentToAdd: Comment = {
        id: Date.now().toString(),
        author: user,
        content: newComment,
        createdAt: new Date().toISOString(),
      };

      setComments(prev => [commentToAdd, ...prev]);
      setNewComment("");
      toast({ title: "Comment posted!" });

    } catch (error) {
      console.error("Failed to post comment", error);
      toast({ title: "Error", description: "Failed to post comment.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Comments</SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1 -mx-6">
            <div className="px-6 space-y-4">
            {comments.length > 0 ? (
                comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-3">
                    <Avatar className="h-8 w-8 border">
                    <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
                    <AvatarFallback>{getInitials(comment.author.name)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                    <div className="bg-muted rounded-lg p-3">
                        <p className="font-semibold text-sm">{comment.author.name}</p>
                        <p className="text-sm">{comment.content}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                        {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                    </p>
                    </div>
                </div>
                ))
            ) : (
                <p className="text-center text-muted-foreground py-8">No comments yet.</p>
            )}
            </div>
        </ScrollArea>
        <div className="mt-auto bg-background pt-4 -mb-6 pb-6">
          <div className="flex items-start gap-3">
             <Avatar className="h-8 w-8 border">
              <AvatarImage src={user?.avatarUrl} alt={user?.name} />
              <AvatarFallback>{user ? getInitials(user.name) : 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1 relative">
              <Textarea
                placeholder="Write a comment..."
                className="pr-12 min-h-[40px]"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8"
                onClick={handleSubmitComment}
                disabled={isSubmitting || !newComment.trim()}
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Send className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
