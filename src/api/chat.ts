import { createMutation } from 'react-query-kit'
import { apiClient } from '@/lib/axios'
import type { Message, SendMessageRequest } from '@/types'

export const useSendMessage = createMutation({
  mutationFn: async (variables: { channelId: string } & SendMessageRequest) => {
    const { channelId, ...body } = variables
    const { data } = await apiClient.post<Message>(`/chat/channels/${channelId}/messages`, body)
    return data
  },
})

export const useLeaveChannel = createMutation({
  mutationFn: async (channelId: string) => {
    await apiClient.delete(`/chat/channels/${channelId}/members/me`)
  },
})
