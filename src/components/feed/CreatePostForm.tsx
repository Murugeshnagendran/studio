"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ImageIcon, Send, Sparkles, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { analyzeMood } from "@/ai/flows/ai-mood-analysis";
import { generateCaptionSuggestions } from "@/ai/flows/ai-caption-suggestions";

export function CreatePostForm() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzingMood, setIsAnalyzingMood] = useState(false);
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);
  const [image, setImage] = useState<File | null>(null);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  const handleMoodAnalysis = async () => {
    if (!content) return;
    setIsAnalyzingMood(true);
    try {
      const result = await analyzeMood(content);
      setContent(prev => `${prev} ${result.emoji}`);
    } catch (error) {
      console.error("Mood analysis failed:", error);
      toast({ title: "Mood analysis failed", variant: "destructive" });
    } finally {
      setIsAnalyzingMood(false);
    }
  };

  const handleCaptionGeneration = async () => {
    if (!image) return;
    setIsGeneratingCaption(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(image);
      reader.onload = async () => {
        const dataUri = reader.result as string;
        const result = await generateCaptionSuggestions({ photoDataUri: dataUri });
        if (result.captions.length > 0) {
          setContent(prev => `${prev ? prev + '\n\n' : ''}${result.captions[0]}`);
        } else {
          toast({ title: "Could not generate a caption." });
        }
      };
    } catch (error) {
      console.error("Caption generation failed:", error);
      toast({ title: "Caption generation failed", variant: "destructive" });
    } finally {
      setIsGeneratingCaption(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content && !image) return;

    setIsSubmitting(true);
    // TODO: Implement actual post creation logic (e.g., upload image, save to Firestore)
    console.log("Submitting post:", { content, image });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({ title: "Post created!", description: "Your post is now live." });
    setContent("");
    setImage(null);
    setIsSubmitting(false);
  };
  
  return (
    <Card>
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <Avatar className="h-10 w-10 border">
              <AvatarImage src={user?.avatarUrl} alt={user?.name} />
              <AvatarFallback>{user ? getInitials(user.name) : 'U'}</AvatarFallback>
            </Avatar>
            <Textarea
              placeholder="What's on your mind?"
              className="flex-1 min-h-[80px] text-base"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
           {image && (
            <div className="pl-14">
              <img src={URL.createObjectURL(image)} alt="Preview" className="rounded-lg max-h-60" />
            </div>
          )}
          <div className="flex justify-between items-center pl-14">
            <div className="flex gap-2">
              <Button type="button" size="icon" variant="ghost" asChild>
                <label htmlFor="image-upload">
                  <ImageIcon className="h-5 w-5 text-muted-foreground" />
                  <input id="image-upload" type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files && setImage(e.target.files[0])} />
                </label>
              </Button>
               <Button type="button" size="icon" variant="ghost" onClick={handleMoodAnalysis} disabled={isAnalyzingMood || !content}>
                {isAnalyzingMood ? <Loader2 className="h-5 w-5 animate-spin"/> : <Sparkles className="h-5 w-5 text-muted-foreground" />}
                <span className="sr-only">Analyze Mood</span>
              </Button>
               {image && <Button type="button" size="icon" variant="ghost" onClick={handleCaptionGeneration} disabled={isGeneratingCaption}>
                {isGeneratingCaption ? <Loader2 className="h-5 w-5 animate-spin"/> : <Sparkles className="h-5 w-5 text-muted-foreground" />}
                 <span className="sr-only">Generate Caption</span>
              </Button>}
            </div>
            <Button type="submit" size="sm" disabled={isSubmitting || (!content && !image)}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              Post
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
