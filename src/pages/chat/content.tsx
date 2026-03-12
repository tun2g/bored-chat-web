'use client'

import { useChatStore } from '@/stores/chat'
import { MessageInput } from '@/components/chat/message-input'
import { ChatHeader } from './components/chat-header'
import { MessageList } from './components/message-list'
import { ChatEndedBanner } from './components/chat-ended-banner'

type ChatContentProps = {
  onEndChat: () => void
  onNewChat: () => void
  isEnding: boolean
}

export function ChatContent({ onEndChat, onNewChat, isEnding }: ChatContentProps) {
  const status = useChatStore((s) => s.status)

  return (
    <div className="mx-auto flex h-dvh w-full max-w-2xl flex-col">
      <ChatHeader onEndChat={onEndChat} isEnding={isEnding} />
      <MessageList />
      {status === 'ended' ? <ChatEndedBanner onNewChat={onNewChat} /> : <MessageInput />}
    </div>
  )
}
