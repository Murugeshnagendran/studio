import { PostCard } from "@/components/feed/PostCard";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { mockPosts, mockUsers } from "@/lib/data";
import { notFound } from "next/navigation";

export default function ProfilePage({ params }: { params: { id: string } }) {
  const user = mockUsers.find((u) => u.id === params.id);
  const userPosts = mockPosts.filter((p) => p.author.id === params.id);

  if (!user) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl">
      <div className="space-y-8">
        <ProfileHeader user={user} postCount={userPosts.length} />
        <div>
          <h2 className="text-2xl font-headline font-bold mb-4">Posts</h2>
          <div className="space-y-6">
            {userPosts.length > 0 ? (
              userPosts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <div className="text-center text-muted-foreground py-16">
                <p>No posts yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
