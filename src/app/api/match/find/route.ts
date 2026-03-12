import { NextResponse } from 'next/server'
import { findMatch } from '../queue'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { user_id, external_user_id, access_token } = body

    if (!user_id || !external_user_id || !access_token) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const result = await findMatch(user_id, external_user_id, access_token)

    return NextResponse.json(result)
  } catch (err) {
    console.error('[Match API] Error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
