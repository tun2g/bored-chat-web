import { apiClient } from '@/lib/axios'
import { API_ROUTES } from '@/constants'
import type { Message, SendMessageRequest } from '@/types'

export const sendMessage = async (variables: { channelId: string } & SendMessageRequest) => {
  const { channelId, ...body } = variables
  const { data } = await apiClient.post<Message>(API_ROUTES.CHAT.MESSAGES(channelId), body)
  return data
}

export const leaveChannel = async (channelId: string) => {
  await apiClient.delete(API_ROUTES.CHAT.MEMBER_ME(channelId))
}
