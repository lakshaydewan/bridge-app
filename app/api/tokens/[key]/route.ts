import { NextRequest, NextResponse } from 'next/server'

// Define the session data structure
interface SessionData {
  access_token: string
  refresh_token: string
  user?: {
    id: string
    email?: string
  }
  [key: string]: unknown
}

// In-memory store (resets when server restarts)
const tokens: Record<string, SessionData> = {}

// POST /api/tokens/:key
// Body: { access_token, refresh_token, ... }

export async function POST(req: NextRequest) {
  try {
    // Extract key from URL path
    const pathname = req.nextUrl.pathname
    const key = pathname.split('/').pop()

    if (!key || typeof key !== 'string') {
      return NextResponse.json({ error: 'Invalid key' }, { status: 400 })
    }

    const body = await req.json()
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
export async function GET(req: NextRequest) {
  try {
    // Extract key from URL path
    const pathname = req.nextUrl.pathname
    const key = pathname.split('/').pop()

    if (!key || typeof key !== 'string') {
      return NextResponse.json({ error: 'Invalid key' }, { status: 400 })
    }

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
