const CALENDAR_API = 'https://www.googleapis.com/calendar/v3'

export type CalendarEvent = {
  id: string
  summary: string
  description?: string
  location?: string
  start: { dateTime: string; timeZone?: string }
  end: { dateTime: string; timeZone?: string }
  status?: string
}

export type CreateEventInput = {
  summary: string
  description?: string
  location?: string
  startDateTime: string
  endDateTime: string
  timeZone?: string
}

export type UpdateEventInput = Partial<CreateEventInput> & { eventId: string }

async function calendarFetch(
  path: string,
  accessToken: string,
  options: RequestInit = {}
) {
  const res = await fetch(`${CALENDAR_API}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  })

  if (!res.ok) {
    const error = await res.text()
    throw new Error(`Google Calendar API error ${res.status}: ${error}`)
  }

  return res.status === 204 ? null : res.json()
}

export async function listEvents(
  accessToken: string,
  options: { maxResults?: number; timeMin?: string; timeMax?: string } = {}
): Promise<CalendarEvent[]> {
  const params = new URLSearchParams({
    maxResults: String(options.maxResults ?? 10),
    orderBy: 'startTime',
    singleEvents: 'true',
    timeMin: options.timeMin ?? new Date().toISOString(),
    ...(options.timeMax ? { timeMax: options.timeMax } : {}),
  })

  const data = await calendarFetch(
    `/calendars/primary/events?${params}`,
    accessToken
  )
  return data.items ?? []
}

export async function createEvent(
  accessToken: string,
  input: CreateEventInput
): Promise<CalendarEvent> {
  return calendarFetch('/calendars/primary/events', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      summary: input.summary,
      description: input.description,
      location: input.location,
      start: {
        dateTime: input.startDateTime,
        timeZone: input.timeZone ?? 'UTC',
      },
      end: {
        dateTime: input.endDateTime,
        timeZone: input.timeZone ?? 'UTC',
      },
    }),
  })
}

export async function updateEvent(
  accessToken: string,
  input: UpdateEventInput
): Promise<CalendarEvent> {
  const body: Record<string, unknown> = {}
  if (input.summary) body.summary = input.summary
  if (input.description !== undefined) body.description = input.description
  if (input.location !== undefined) body.location = input.location
  if (input.startDateTime)
    body.start = {
      dateTime: input.startDateTime,
      timeZone: input.timeZone ?? 'UTC',
    }
  if (input.endDateTime)
    body.end = {
      dateTime: input.endDateTime,
      timeZone: input.timeZone ?? 'UTC',
    }

  return calendarFetch(
    `/calendars/primary/events/${input.eventId}`,
    accessToken,
    { method: 'PATCH', body: JSON.stringify(body) }
  )
}

export async function deleteEvent(
  accessToken: string,
  eventId: string
): Promise<void> {
  await calendarFetch(`/calendars/primary/events/${eventId}`, accessToken, {
    method: 'DELETE',
  })
}
