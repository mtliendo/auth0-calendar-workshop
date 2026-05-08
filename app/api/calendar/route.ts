import { NextRequest, NextResponse } from 'next/server'
import { auth0 } from '@/lib/auth0'
import {
  listEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from '@/lib/google-calendar'

async function getGoogleToken(): Promise<{ token: string } | { error: string; status: number }> {
  const session = await auth0.getSession()
  if (!session) return { error: 'Unauthorized', status: 401 }

  try {
    const { token } = await auth0.getAccessTokenForConnection({
      connection: 'google-oauth2',
    })
    return { token }
  } catch {
    return { error: 'Google Calendar not connected', status: 403 }
  }
}

export async function GET(request: NextRequest) {
  const result = await getGoogleToken()
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  const { searchParams } = new URL(request.url)
  const maxResults = Number(searchParams.get('maxResults') ?? 10)
  const timeMin = searchParams.get('timeMin') ?? undefined
  const timeMax = searchParams.get('timeMax') ?? undefined

  const events = await listEvents(result.token, { maxResults, timeMin, timeMax })
  return NextResponse.json({ events })
}

export async function POST(request: NextRequest) {
  const result = await getGoogleToken()
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  const body = await request.json()
  const event = await createEvent(result.token, body)
  return NextResponse.json({ event }, { status: 201 })
}

export async function PATCH(request: NextRequest) {
  const result = await getGoogleToken()
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  const body = await request.json()
  const event = await updateEvent(result.token, body)
  return NextResponse.json({ event })
}

export async function DELETE(request: NextRequest) {
  const result = await getGoogleToken()
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  const { searchParams } = new URL(request.url)
  const eventId = searchParams.get('eventId')
  if (!eventId) {
    return NextResponse.json({ error: 'Missing eventId' }, { status: 400 })
  }

  await deleteEvent(result.token, eventId)
  return NextResponse.json({ success: true })
}
