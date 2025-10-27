import { Conversation } from "@/components/chat/Conversation";
import { mockConversations, mockMessages, mockUsers } from "@/lib/data";
import { useAuth } from "@/hooks/use-auth";
import { notFound } from "next/navigation";

export default function ConversationPage({ params }: { params: { id: string } }) {
  // In a real app, you would fetch conversation data.
  // The current logged-in user would be derived from auth state.
  const conversation = mockConversations.find(c => c.id === params.id);
  const messages = mockMessages[params.id] || [];
  const currentUser = mockUsers[0]; // Mock current user

  if (!conversation) {
    notFound();
  }
  
  const otherUser = conversation.participants.find(p => p.id !== currentUser.id);
  
  if (!otherUser) {
      notFound();
  }

  return (
    <Conversation 
      messages={messages} 
      currentUser={currentUser}
      otherUser={otherUser}
    />
  );
}
