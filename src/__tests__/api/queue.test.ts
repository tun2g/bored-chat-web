/**
 * Tests for the matchmaking queue logic.
 * We test findMatch and cancelMatch directly since they are pure server-side functions.
 */

// Mock fetch globally for createDirectChannel calls
const mockFetch = jest.fn()
global.fetch = mockFetch

// We need to re-import for each test to get fresh module state
let findMatch: typeof import('@/app/api/v1/match/queue').findMatch
let cancelMatch: typeof import('@/app/api/v1/match/queue').cancelMatch

beforeEach(async () => {
  jest.resetModules()
  mockFetch.mockReset()
  const mod = await import('@/app/api/v1/match/queue')
  findMatch = mod.findMatch
  cancelMatch = mod.cancelMatch
})

describe('matchmaking queue', () => {
  it('returns waiting when no other users in queue', async () => {
    const result = await findMatch('user-1', 'ext-1', 'token-1')
    expect(result).toEqual({ status: 'waiting' })
  })

  it('matches two users and returns channelId', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 'channel-123' }),
    })

    // First user waits
    const result1 = await findMatch('user-1', 'ext-1', 'token-1')
    expect(result1.status).toBe('waiting')

    // Second user triggers match
    const result2 = await findMatch('user-2', 'ext-2', 'token-2')
    expect(result2.status).toBe('matched')
    expect(result2.channelId).toBe('channel-123')
  })

  it('first user can poll and find match result', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 'channel-123' }),
    })

    await findMatch('user-1', 'ext-1', 'token-1')
    await findMatch('user-2', 'ext-2', 'token-2')

    // First user polls again and finds their match
    const result = await findMatch('user-1', 'ext-1', 'token-1')
    expect(result.status).toBe('matched')
    expect(result.channelId).toBe('channel-123')
  })

  it('returns waiting when channel creation fails', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: async () => 'Internal Server Error',
    })

    await findMatch('user-1', 'ext-1', 'token-1')
    const result = await findMatch('user-2', 'ext-2', 'token-2')
    expect(result.status).toBe('waiting')
  })

  it('cancelMatch removes user from queue', async () => {
    await findMatch('user-1', 'ext-1', 'token-1')
    cancelMatch('user-1')

    // Second user should not match with cancelled user
    const result = await findMatch('user-2', 'ext-2', 'token-2')
    expect(result.status).toBe('waiting')
  })

  it('does not match user with themselves', async () => {
    const result1 = await findMatch('user-1', 'ext-1', 'token-1')
    expect(result1.status).toBe('waiting')

    // Same user polls again
    const result2 = await findMatch('user-1', 'ext-1', 'token-1')
    expect(result2.status).toBe('waiting')
  })
})
