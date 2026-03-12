export const API_ROUTES = {
  AUTH: {
    CONNECT: '/auth/connect',
    REFRESH: '/api/v1/auth/refresh',
  },
  CHAT: {
    CHANNEL: (channelId: string) => `/chat/channels/${channelId}`,
    MEMBERS: (channelId: string) => `/chat/channels/${channelId}/members`,
    MEMBER_ME: (channelId: string) => `/chat/channels/${channelId}/members/me`,
    MESSAGES: (channelId: string) => `/chat/channels/${channelId}/messages`,
  },
  MATCH: {
    FIND: '/api/match/find',
    CANCEL: '/api/match/cancel',
  },
} as const
