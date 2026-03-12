export type User = {
  id: string
  first_name: string
  last_name: string
  email: string
  avatar: string
  is_active: boolean
  status: string
  role: string
  external_user_id: string
  created_at: string
  updated_at: string
}

export type AuthResponse = {
  user: User
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: number
}

export type Channel = {
  id: string
  name: string
  description: string
  type: 'direct' | 'group' | 'open'
  avatar: string
  member_count: number
  message_count: number
  last_message_at: string
  is_frozen: boolean
  category: string
  created_at: string
  updated_at: string
}

export type ChannelMember = {
  id: string
  user_id: string
  external_user_id: string
  role: string
  nickname: string
  unread_count: number
  last_read_message_id: string
  push_enabled: boolean
  visibility: string
  joined_at: string
  user_name: string
  user_avatar: string
}

export type MessageSender = {
  id: string
  user_id: string
  external_user_id: string
  user_name: string
  user_avatar: string
  role: string
  nickname: string
}

export type Message = {
  id: string
  channel_id: string
  sender: MessageSender
  type: 'text' | 'file' | 'image' | 'video' | 'audio' | 'system'
  content: string
  mentioned_user_ids: string[]
  parent_message_id: string | null
  thread_info: {
    reply_count: number
    last_replied_at: string
  } | null
  attachments: MessageAttachment[]
  reactions: ReactionSummary[]
  is_edited: boolean
  is_deleted: boolean
  delivery_status: string
  created_at: string
  updated_at: string
}

export type MessageAttachment = {
  id: string
  type: string
  file_name: string
  file_url: string
  file_key: string
  file_size: number
  mime_type: string
  thumbnail_url: string
}

export type ReactionSummary = {
  emoji: string
  count: number
  user_ids: string[]
  user_reaction_ids: Record<string, string>
}

export type SendMessageRequest = {
  type: string
  content: string
  parent_message_id?: string
  mentioned_user_ids?: string[]
}

export type ChannelWithMembership = {
  channel: Channel
  membership: ChannelMember
  unread_count: number
  last_message: Message | null
}

export type PaginatedResponse<T> = {
  data: T[]
  pagination: {
    page: number
    page_size: number
    total: number
    total_pages: number
    has_next: boolean
    has_prev: boolean
  }
}

// WebSocket event types
export type WSMessagePayload = {
  id: string
  channel_id: string
  sender: MessageSender
  content: string
  type: string
  is_edited: boolean
  parent_message_id: string | null
  created_at: string
  attachments: MessageAttachment[]
  reactions: Record<string, string[]>
  mentioned_user_ids: string[]
}

export type WSTypingPayload = {
  channel_id: string
  user_id: string
  user_name: string
  user_avatar: string
}

export type WSEvent<T = unknown> = {
  type: string
  payload: T
  timestamp: string
  request_id?: string
}
