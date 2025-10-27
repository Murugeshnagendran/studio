import { CreatePostForm } from "@/components/feed/CreatePostForm";
import { PostCard } from "@/components/feed/PostCard";
import { mockPosts } from "@/lib/data";

export default function HomePage() {
  // In a real app, you would fetch posts from a service
  const posts = mockPosts;

  return (
    <div className="container mx-auto max-w-2xl px-0">
      <div className="space-y-6">
        <CreatePostForm />
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
