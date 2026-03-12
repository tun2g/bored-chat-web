'use client'

import { useState, useRef, useCallback, useEffect, type KeyboardEvent } from 'react'
import { chatWs } from '@/lib/websocket'
import { useSendMessage } from '@/hooks/apis/chat'
import { useChatStore } from '@/stores/chat'

export function MessageInput() {
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isTypingRef = useRef(false)

  const activeChannel = useChatStore((s) => s.activeChannel)
  const status = useChatStore((s) => s.status)
  const sendMessage = useSendMessage()

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    }
  }, [])

  const handleTyping = useCallback(() => {
    if (!activeChannel) return

    if (!isTypingRef.current) {
      isTypingRef.current = true
      chatWs.send({
        type: 'typing.start',
        payload: { channel_id: activeChannel.id },
      })
    }

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)

    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false
      chatWs.send({
        type: 'typing.stop',
        payload: { channel_id: activeChannel.id },
      })
    }, 2000)
  }, [activeChannel])

  const handleSend = useCallback(() => {
    const trimmed = text.trim()
    if (!trimmed || !activeChannel || status !== 'connected') return

    sendMessage.mutate({
      channelId: activeChannel.id,
      type: 'text',
      content: trimmed,
    })

    setText('')
    inputRef.current?.focus()

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
      isTypingRef.current = false
      chatWs.send({
        type: 'typing.stop',
        payload: { channel_id: activeChannel.id },
      })
    }
  }, [text, activeChannel, status, sendMessage])

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const isDisabled = status !== 'connected'

  return (
    <div className="border-t border-white/10 bg-white/5 p-4">
      <div className="flex items-end gap-3">
        <textarea
          ref={inputRef}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            handleTyping()
          }}
          onKeyDown={handleKeyDown}
          placeholder={isDisabled ? 'Chat ended...' : 'Type a message...'}
          disabled={isDisabled}
          rows={1}
          className="flex-1 resize-none rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none transition-all focus:border-violet-500 focus:ring-1 focus:ring-violet-500 disabled:opacity-50 max-h-32"
        />
        <button
          onClick={handleSend}
          disabled={isDisabled || !text.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white transition-all hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
