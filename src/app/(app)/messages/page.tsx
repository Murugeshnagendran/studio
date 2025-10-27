import { ConversationList } from '@/components/chat/ConversationList'
import { mockConversations } from '@/lib/data'
import { MessageSquare } from 'lucide-react'

export default function MessagesPage() {
  const conversations = mockConversations
  return (
    <>
      <div className="flex-1 justify-center items-center h-full hidden md:flex flex-col gap-4 text-center">
        <MessageSquare className="w-16 h-16 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight">Select a message</h3>
        <p className="text-sm text-muted-foreground">
          Choose from your existing conversations, or start a new one.
        </p>
      </div>
      <div className="md:hidden">
        <ConversationList conversations={conversations} />
      </div>
    </>
  )
}
