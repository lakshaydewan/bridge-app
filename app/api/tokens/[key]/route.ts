import { NextRequest, NextResponse } from 'next/server'

// In-memory store (resets when server restarts)
const tokens: Record<string, any> = {}

// POST /api/tokens/:key
// Body: { access_token, refresh_token, ... }

export async function POST(
  req: NextRequest,
  { params }: { params: { key: string } }
) {
  try {
    const key = params.key
    const body = await req.json()

    if (!key || typeof key !== 'string') {
      return NextResponse.json({ error: 'Invalid key' }, { status: 400 })
    }

    tokens[key] = body

    console.log(`Stored tokens for key=${key}`)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

// GET /api/tokens/:key
// Returns tokens and deletes them from store
export async function GET(
  req: NextRequest,
  { params }: { params: { key: string } }
) {
  try {
    const key = params.key

    if (!tokens[key]) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const value = tokens[key]
    delete tokens[key] // one-time use

    return NextResponse.json(value)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
