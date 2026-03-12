const API_BASE = `${process.env.BACKEND_URL || 'http://localhost:8000'}/api/v1`
const API_KEY = process.env.API_KEY || process.env.NEXT_PUBLIC_API_KEY || ''
const STALE_MS = 60_000

type WaitingUser = {
  userId: string
  externalUserId: string
  accessToken: string
  enqueuedAt: number
}

// Server-side state (persists across requests in the same process)
const waitingUsers = new Map<string, WaitingUser>()
const matchedChannels = new Map<string, string>() // userId -> channelId

function pruneStale() {
  const now = Date.now()
  for (const [id, entry] of waitingUsers) {
    if (now - entry.enqueuedAt > STALE_MS) {
      waitingUsers.delete(id)
    }
  }
}

async function createDirectChannel(
  accessToken: string,
  targetExternalUserId: string,
): Promise<string> {
  const res = await fetch(`${API_BASE}/chat/channels`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      'X-Api-Key': API_KEY,
    },
    body: JSON.stringify({
      type: 'direct',
      target_external_user_id: targetExternalUserId,
    }),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Create channel failed: ${res.status} ${text}`)
  }

  const data = await res.json()
  return data.id as string
}

export async function findMatch(
  userId: string,
  externalUserId: string,
  accessToken: string,
): Promise<{ status: 'waiting' | 'matched'; channelId?: string }> {
  // Already matched?
  const existing = matchedChannels.get(userId)
  if (existing) {
    return { status: 'matched', channelId: existing }
  }

  pruneStale()

  // Add/update in waiting pool
  waitingUsers.set(userId, {
    userId,
    externalUserId,
    accessToken,
    enqueuedAt: Date.now(),
  })

  // Find a partner (any other waiting user)
  for (const [partnerId, partner] of waitingUsers) {
    if (partnerId === userId) continue

    // Found a partner! Remove both from waiting pool
    waitingUsers.delete(partnerId)
    waitingUsers.delete(userId)

    const me = { userId, externalUserId, accessToken, enqueuedAt: Date.now() }

    try {
      // Create a direct channel between the two users
      const channelId = await createDirectChannel(accessToken, partner.externalUserId)

      // Store result for both users
      matchedChannels.set(userId, channelId)
      matchedChannels.set(partnerId, channelId)

      // Auto-cleanup after 5 minutes
      setTimeout(() => {
        matchedChannels.delete(userId)
        matchedChannels.delete(partnerId)
      }, 5 * 60_000)

      return { status: 'matched', channelId }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err)
      console.error('[MatchQueue] Channel creation failed:', errMsg)
      // Put both users back in queue on failure
      waitingUsers.set(partnerId, partner)
      waitingUsers.set(userId, me)
      return { status: 'waiting' }
    }
  }

  return { status: 'waiting' }
}

export function cancelMatch(userId: string) {
  waitingUsers.delete(userId)
  matchedChannels.delete(userId)
}
