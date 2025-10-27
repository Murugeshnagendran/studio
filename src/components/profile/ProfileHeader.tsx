"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { User } from "@/lib/types";
import Image from "next/image";

interface ProfileHeaderProps {
  user: User;
  postCount: number;
}

export function ProfileHeader({ user, postCount }: ProfileHeaderProps) {
  const { user: currentUser } = useAuth();
  const isCurrentUser = currentUser?.id === user.id;

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <Card className="overflow-hidden">
      <div className="relative h-48 w-full bg-muted">
        <Image
          src={user.coverUrl}
          alt={`${user.name}'s cover photo`}
          layout="fill"
          objectFit="cover"
          data-ai-hint="cover photo"
        />
      </div>
      <CardContent className="p-4 relative">
        <div className="flex justify-between items-start">
            <div className="-mt-16">
            <Avatar className="h-24 w-24 border-4 border-card">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback className="text-3xl">{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-bold font-headline mt-2">{user.name}</h1>
            <p className="text-sm text-muted-foreground">@{user.name.toLowerCase().replace(" ", "")}</p>
            </div>
            
            {isCurrentUser ? (
                <Button>Edit Profile</Button>
            ) : (
                <Button>Follow</Button>
            )}
        </div>

        <p className="mt-4 text-sm">{user.bio}</p>

        <div className="mt-4 flex gap-4 text-sm">
            <div className="flex items-center gap-1">
                <span className="font-bold">{postCount}</span>
                <span className="text-muted-foreground">Posts</span>
            </div>
             <div className="flex items-center gap-1">
                <span className="font-bold">256</span>
                <span className="text-muted-foreground">Followers</span>
            </div>
             <div className="flex items-center gap-1">
                <span className="font-bold">128</span>
                <span className="text-muted-foreground">Following</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
