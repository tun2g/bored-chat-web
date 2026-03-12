import { useCallback, useEffect, useRef, useState } from 'react'
import { useChatStore } from '@/stores/chat'
import { useAuthStore } from '@/stores/auth'
import { apiClient } from '@/lib/axios'
import { API_ROUTES } from '@/constants'
import type { AuthResponse, ChannelMember, ChannelWithMembership, PaginatedResponse } from '@/types'

const POLL_INTERVAL = 2000

export type RandomMatchHook = {
  findMatch: (firstName: string, lastName: string) => void
  cancelSearch: () => void
  isSearching: boolean
}

export function useRandomMatch(): RandomMatchHook {
  const setStatus = useChatStore((s) => s.setStatus)
  const setActiveChat = useChatStore((s) => s.setActiveChat)
  const setAuth = useAuthStore((s) => s.setAuth)
  const logout = useAuthStore((s) => s.logout)
  const [isSearching, setIsSearching] = useState(false)

  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const searchingRef = useRef(false)
  const cancelledRef = useRef(false)

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current)
      pollRef.current = null
    }
  }, [])

  const cancelSearch = useCallback(() => {
    const userId = useAuthStore.getState().user?.id
    cancelledRef.current = true
    stopPolling()
    if (userId) {
      fetch(API_ROUTES.MATCH.CANCEL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId }),
      }).catch(() => {})
    }
    logout()
    searchingRef.current = false
    setIsSearching(false)
    setStatus('idle')
  }, [stopPolling, setStatus, logout])

  useEffect(() => {
    return () => {
      cancelledRef.current = true
      stopPolling()
    }
  }, [stopPolling])

  const findMatch = useCallback(
    (firstName: string, lastName: string) => {
      if (searchingRef.current) return
      searchingRef.current = true
      cancelledRef.current = false

      setStatus('searching')
      setIsSearching(true)

      const run = async () => {
        try {
          // 1. Create anonymous user
          const externalUserId = crypto.randomUUID()
          const { data: authData } = await apiClient.post<AuthResponse>(API_ROUTES.AUTH.CONNECT, {
            user_id: externalUserId,
            first_name: firstName,
            last_name: lastName,
          })

          if (cancelledRef.current) return

          const myUserId = authData.user.id
          setAuth(authData.user, authData.access_token, authData.refresh_token)

          // 2. Poll the server-side matchmaking endpoint
          let matchedChannelId: string | null = null
          let pollingInProgress = false

          const pollForMatch = async () => {
            if (cancelledRef.current || matchedChannelId || pollingInProgress) return
            pollingInProgress = true

            try {
              const res = await fetch(API_ROUTES.MATCH.FIND, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  user_id: myUserId,
                  external_user_id: externalUserId,
                  access_token: authData.access_token,
                }),
              })

              if (!res.ok || cancelledRef.current) return

              const data = await res.json()

              if (data.status === 'matched' && data.channelId) {
                // Stop polling first — we have the match
                matchedChannelId = data.channelId
                stopPolling()

                // Fetch channel details and partner info
                const { data: channelData } = await apiClient.get<ChannelWithMembership>(
                  API_ROUTES.CHAT.CHANNEL(data.channelId),
                )

                const { data: members } = await apiClient.get<PaginatedResponse<ChannelMember>>(
                  API_ROUTES.CHAT.MEMBERS(data.channelId),
                )

                const partner = members.data?.find((m) => m.user_id !== myUserId)
                const partnerName = partner
                  ? `${partner.user_name}`.trim() || 'Stranger'
                  : 'Stranger'

                setActiveChat(channelData.channel, channelData.membership, partnerName)
                searchingRef.current = false
                setIsSearching(false)
              }
            } catch (err) {
              // If channel details fetch failed, allow retry on next poll
              if (matchedChannelId) {
                matchedChannelId = null
                if (!pollRef.current && !cancelledRef.current) {
                  pollRef.current = setInterval(pollForMatch, POLL_INTERVAL)
                }
              }
              console.error('[RandomMatch] poll error:', err)
            } finally {
              pollingInProgress = false
            }
          }

          // Poll immediately, then every 2 seconds
          await pollForMatch()
          if (!cancelledRef.current && !matchedChannelId) {
            pollRef.current = setInterval(pollForMatch, POLL_INTERVAL)
          }
        } catch (err) {
          console.error('[RandomMatch] findMatch error:', err)
          searchingRef.current = false
          setStatus('idle')
          setIsSearching(false)
        }
      }

      run()
    },
    [setStatus, setActiveChat, setAuth, stopPolling],
  )

  return { findMatch, cancelSearch, isSearching }
}
