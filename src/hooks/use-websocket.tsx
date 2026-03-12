'use client'

import { useEffect } from 'react'
import { chatWs } from '@/lib/websocket'
import { useAuthStore } from '@/stores/auth'
import { useChatStore } from '@/stores/chat'
import type { ReactNode } from 'react'
import type { WSEvent, WSMessagePayload, WSTypingPayload } from '@/types'

function useWebSocket() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const user = useAuthStore((s) => s.user)
  const activeChannel = useChatStore((s) => s.activeChannel)
  const addMessage = useChatStore((s) => s.addMessage)
  const addTypingUser = useChatStore((s) => s.addTypingUser)
  const removeTypingUser = useChatStore((s) => s.removeTypingUser)
  const endChat = useChatStore((s) => s.endChat)

  useEffect(() => {
    if (!accessToken) return
    chatWs.connect(accessToken)
    return () => chatWs.disconnect()
  }, [accessToken])

  useEffect(() => {
    if (!activeChannel) return

    const unsubMessage = chatWs.on('message.new', (event: WSEvent) => {
      const payload = event.payload as WSMessagePayload
      if (payload.channel_id !== activeChannel.id) return
      if (useChatStore.getState().status !== 'connected') return

      addMessage({
        id: payload.id,
        channel_id: payload.channel_id,
        sender: payload.sender,
        type: payload.type as 'text',
        content: payload.content,
        mentioned_user_ids: payload.mentioned_user_ids || [],
        parent_message_id: payload.parent_message_id,
        thread_info: null,
        attachments: payload.attachments || [],
        reactions: [],
        is_edited: payload.is_edited,
        is_deleted: false,
        delivery_status: 'delivered',
        created_at: payload.created_at,
        updated_at: payload.created_at,
      })
    })

    const unsubTypingStart = chatWs.on('typing.start', (event: WSEvent) => {
      const payload = event.payload as WSTypingPayload
      if (payload.channel_id !== activeChannel.id) return
      if (payload.user_id === user?.id) return
      addTypingUser(payload.user_name)
    })

    const unsubTypingStop = chatWs.on('typing.stop', (event: WSEvent) => {
      const payload = event.payload as WSTypingPayload
      if (payload.channel_id !== activeChannel.id) return
      removeTypingUser(payload.user_name)
    })

    const unsubMemberLeave = chatWs.on('member.leave', (event: WSEvent) => {
      const payload = event.payload as { channel_id: string; user_id: string }
      if (payload.channel_id !== activeChannel.id) return
      if (payload.user_id !== user?.id) {
        endChat()
      }
    })

    return () => {
      unsubMessage()
      unsubTypingStart()
      unsubTypingStop()
      unsubMemberLeave()
    }
  }, [activeChannel, user?.id, addMessage, addTypingUser, removeTypingUser, endChat])
}

export function WebSocketInit({ children }: { children: ReactNode }) {
  useWebSocket()
  return <>{children}</>
}
