'use client'

import { useEffect, useRef } from 'react'
import { MessageBubble } from '@/components/chat/message-bubble'
import { TypingIndicator } from '@/components/chat/typing-indicator'
import { useChatStore } from '@/stores/chat'
import { useAuthStore } from '@/stores/auth'

export function MessageList() {
  const messages = useChatStore((s) => s.messages)
  const user = useAuthStore((s) => s.user)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {messages.length === 0 && (
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <p className="text-sm text-white/30">Say hello to your chat partner!</p>
            <p className="mt-1 text-xs text-white/20">
              This conversation is temporary and will disappear when either of you leaves.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isOwn={msg.sender.user_id === user?.id} />
        ))}
      </div>

      <TypingIndicator />
      <div ref={bottomRef} />
    </div>
  )
}
