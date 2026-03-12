'use client'

import { clsx } from 'clsx'
import type { Message } from '@/types'

type MessageBubbleProps = {
  message: Message
  isOwn: boolean
}

export function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  const time = new Date(message.created_at).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className={clsx('flex w-full', isOwn ? 'justify-end' : 'justify-start')}>
      <div
        className={clsx('max-w-[75%] rounded-2xl px-4 py-2.5', {
          'bg-violet-600 text-white rounded-br-md': isOwn,
          'bg-white/10 text-white rounded-bl-md': !isOwn,
        })}
      >
        <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">{message.content}</p>
        <p className={clsx('mt-1 text-[10px]', isOwn ? 'text-violet-200' : 'text-white/40')}>
          {time}
        </p>
      </div>
    </div>
  )
}
