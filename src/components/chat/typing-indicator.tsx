'use client'

import { useChatStore } from '@/stores/chat'

export function TypingIndicator() {
  const typingUsers = useChatStore((s) => s.typingUsers)

  if (typingUsers.length === 0) return null

  const text =
    typingUsers.length === 1
      ? `${typingUsers[0]} is typing`
      : `${typingUsers.join(', ')} are typing`

  return (
    <div className="px-4 py-1.5">
      <p className="text-xs text-white/40 flex items-center gap-1.5">
        <span className="flex gap-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce [animation-delay:300ms]" />
        </span>
        {text}
      </p>
    </div>
  )
}
