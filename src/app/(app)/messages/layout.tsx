import { ConversationList } from "@/components/chat/ConversationList";
import { mockConversations } from "@/lib/data";
import AppLayout from "../layout";

export default function MessagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // In a real app, conversations would be fetched for the current user
  const conversations = mockConversations;

  return (
    <AppLayout headerTitle="Messages">
      <div className="h-full w-full flex-1 -m-4 lg:-m-6">
          <div className="grid h-[calc(100vh-4rem)] md:grid-cols-[300px_1fr] lg:grid-cols-[350px_1fr]">
              <div className="hidden md:flex flex-col border-r bg-card">
                  <ConversationList conversations={conversations} />
              </div>
              <div className="flex flex-col bg-background">
                  {children}
              </div>
          </div>
      </div>
    </AppLayout>
  );
}
