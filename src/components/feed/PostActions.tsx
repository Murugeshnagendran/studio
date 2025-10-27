"use client";

import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Post } from "@/lib/types";
import { CommentSheet } from "./CommentSheet";
import { useToast } from "@/hooks/use-toast";

export function PostActions({ post }: { post: Post }) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const { toast } = useToast();

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };
  
  const handleShare = () => {
    // In a real app, this would open a share dialog
    navigator.clipboard.writeText(`${window.location.origin}/post/${post.id}`);
    toast({ title: "Link copied!", description: "Post link copied to clipboard." });
  };

  return (
    <div className="w-full flex justify-between items-center text-muted-foreground">
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" onClick={handleLike} className="group">
          <Heart className={cn("h-5 w-5 transition-all", isLiked ? "fill-red-500 text-red-500" : "group-hover:text-red-500")} />
        </Button>
        <span className="text-sm min-w-[1rem]">{likeCount > 0 && likeCount}</span>
      </div>

      <CommentSheet post={post}>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="group">
            <MessageCircle className="h-5 w-5 group-hover:text-primary" />
          </Button>
          <span className="text-sm min-w-[1rem]">{post.comments.length > 0 && post.comments.length}</span>
        </div>
      </CommentSheet>

      <Button variant="ghost" size="icon" onClick={handleShare} className="group">
        <Share2 className="h-5 w-5 group-hover:text-green-500" />
      </Button>
    </div>
  );
}
