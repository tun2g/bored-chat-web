'use client'

import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useChatStore } from '@/stores/chat'
import { useAuthStore } from '@/stores/auth'
import { ROUTES } from '@/constants'
import { useLeaveChannel } from '@/hooks/apis/chat'
import { ChatContent } from './content'

export function ChatContainer() {
  const status = useChatStore((s) => s.status)
  const activeChannel = useChatStore((s) => s.activeChannel)
  const endChat = useChatStore((s) => s.endChat)
  const reset = useChatStore((s) => s.reset)
  const logout = useAuthStore((s) => s.logout)
  const router = useRouter()
  const leaveChannel = useLeaveChannel()

  useEffect(() => {
    if (!activeChannel && status !== 'ended') {
      router.push(ROUTES.HOME)
    }
  }, [activeChannel, status, router])

  const handleEndChat = useCallback(async () => {
    if (!activeChannel) return
    try {
      await leaveChannel.mutateAsync(activeChannel.id)
    } catch {
      // ignore
    }
    endChat()
  }, [activeChannel, leaveChannel, endChat])

  const handleNewChat = useCallback(() => {
    reset()
    logout()
    router.push(ROUTES.HOME)
  }, [reset, logout, router])

  return (
    <ChatContent
      onEndChat={handleEndChat}
      onNewChat={handleNewChat}
      isEnding={leaveChannel.isPending}
    />
  )
}
