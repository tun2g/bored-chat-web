import { createMutation } from 'react-query-kit'
import { QUERY_KEYS } from '@/constants'
import { sendMessage, leaveChannel } from '@/services/chat'

export const useSendMessage = createMutation({
  mutationKey: [QUERY_KEYS.CHAT.SEND_MESSAGE],
  mutationFn: sendMessage,
})

export const useLeaveChannel = createMutation({
  mutationKey: [QUERY_KEYS.CHAT.LEAVE_CHANNEL],
  mutationFn: leaveChannel,
})
