import { NextResponse } from 'next/server'
import { cancelMatch } from '../queue'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { user_id } = body

    if (!user_id) {
      return NextResponse.json({ error: 'Missing user_id' }, { status: 400 })
    }

    cancelMatch(user_id)
    return NextResponse.json({ status: 'cancelled' })
  } catch (err) {
    console.error('[Match Cancel] Error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
