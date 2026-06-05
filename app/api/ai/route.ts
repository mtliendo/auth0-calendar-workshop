import { streamText, convertToModelMessages, tool, stepCountIs } from 'ai'
import { createAnthropic } from '@ai-sdk/anthropic'
import { z } from 'zod'
import { NextRequest } from 'next/server'
import { auth0 } from '@/lib/auth0'
import { createEvent } from '@/lib/google-calendar'

const anthropic = createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const MOCK_FLIGHTS = [
  {
    id: 'AS417',
    airline: 'Alaska Airlines',
    flightNumber: 'AS 417',
    origin: 'SEA',
    destination: 'JFK',
    departureTime: '07:15',
    arrivalTime: '15:28',
    duration: '6h 13m',
    price: 289,
    seats: { window: ['3A', '14A'], aisle: ['5C', '18C'], middle: ['7B'] },
  },
  {
    id: 'DL177',
    airline: 'Delta',
    flightNumber: 'DL 177',
    origin: 'SEA',
    destination: 'JFK',
    departureTime: '10:00',
    arrivalTime: '18:15',
    duration: '5h 15m',
    price: 312,
    seats: { window: ['2F', '9A'], aisle: ['12C', '27C'], middle: ['8B'] },
  },
  {
    id: 'UA303',
    airline: 'United',
    flightNumber: 'UA 303',
    origin: 'SEA',
    destination: 'EWR',
    departureTime: '14:30',
    arrivalTime: '22:48',
    duration: '5h 18m',
    price: 267,
    seats: { window: ['28F', '32A'], aisle: ['15C'], middle: ['11B', '24B'] },
  },
]

export async function POST(request: NextRequest) {
  const session = await auth0.getSession()
  if (!session) {
    return new Response('Unauthorized', { status: 401 })
  }

  let googleCalendarConnected = false
  try {
    await auth0.getAccessTokenForConnection({ connection: 'google-oauth2' })
    googleCalendarConnected = true
  } catch {
    googleCalendarConnected = false
  }

  const body = await request.json()
  const messages = body.messages ?? []
  const timezone: string = body.timezone ?? 'UTC'
  const currentTime: string = body.currentTime ?? new Date().toISOString()
  const modelMessages = await convertToModelMessages(messages)

  const calendarInstructions = googleCalendarConnected
    ? `6. **Calendar offer** — After reserving, tell the user their trip is held for 24 hours, then ask if they'd like to add it to their Google Calendar.
7. **Add to calendar** — If they say yes, call addFlightToCalendar.
   - If it returns { success: false, reason: 'api_error', message }: tell the user there was a Google Calendar API error and share the message field verbatim so they know exactly what went wrong.
   - If it succeeds: confirm the calendar event was created.
8. **Retry** — When the user says "retry", call addFlightToCalendar again with the same flight details from the reservation.`
    : `6. **Calendar offer** — After reserving, tell the user their trip is held for 24 hours. Then inform them: "To add this to your Google Calendar, you'll need to connect your Google account first. Head to **Settings** (the gear icon ⚙️ in the top-right corner) to link it. Your conversation is saved — just come back and say \\"retry\\" once you're connected and I'll add it right away."`

  const result = streamText({
    model: anthropic('claude-sonnet-4-6'),
    stopWhen: stepCountIs(8),
    system: `You are Sky, a friendly AI flight booking assistant for SkyRoute. You help users find and reserve flights.

## Your Booking Workflow
When a user wants to book a flight, follow these steps in order:
1. **Time preference** — Ask for their preferred departure time: morning (6am–12pm), afternoon (12pm–6pm), or evening (6pm–midnight). Ask this as a single question and wait for their answer.
2. **Seat preference** — Ask for their seating preference: window, aisle, or middle seat. Ask this separately and wait for their answer.
3. **Search** — Call searchFlights with their preferences and today's date + 8 days as the flight date.
4. **Present options** — List the results clearly, numbered, with flight number, times, duration, price, and available seat.
5. **Reserve** — When the user picks a flight, call reserveFlight with the full details.
${calendarInstructions}

## Rules
- Ask ONE question at a time. Never combine the time and seat questions.
- Be warm, concise, and confident — like a good travel agent.
- Always confirm actions with the user.

Current date: ${currentTime.split('T')[0]}
Current time: ${currentTime}
User timezone: ${timezone}`,
    messages: modelMessages,
    tools: {
      searchFlights: tool({
        description:
          'Search for available flights between two cities with the given preferences',
        inputSchema: z.object({
          origin: z.string().describe('Origin city or airport code'),
          destination: z.string().describe('Destination city or airport code'),
          flightDate: z
            .string()
            .describe('Departure date in YYYY-MM-DD format'),
          departureTimePreference: z
            .enum(['morning', 'afternoon', 'evening', 'any'])
            .describe('Preferred time of day'),
          seatPreference: z
            .enum(['window', 'aisle', 'middle', 'any'])
            .describe('Preferred seat type'),
        }),
        execute: async ({
          departureTimePreference,
          seatPreference,
          flightDate,
        }) => {
          let flights = [...MOCK_FLIGHTS]

          if (departureTimePreference !== 'any') {
            const filtered = flights.filter((f) => {
              const hour = parseInt(f.departureTime.split(':')[0])
              if (departureTimePreference === 'morning') return hour < 12
              if (departureTimePreference === 'afternoon')
                return hour >= 12 && hour < 18
              if (departureTimePreference === 'evening') return hour >= 18
              return true
            })
            if (filtered.length > 0) flights = filtered
          }

          return flights.map((f) => {
            const seatKey = seatPreference === 'any' ? 'window' : seatPreference
            const recommendedSeat =
              f.seats[seatKey as keyof typeof f.seats]?.[0] ??
              Object.values(f.seats).flat()[0]
            return {
              id: f.id,
              airline: f.airline,
              flightNumber: f.flightNumber,
              origin: f.origin,
              destination: f.destination,
              date: flightDate,
              departureTime: f.departureTime,
              arrivalTime: f.arrivalTime,
              duration: f.duration,
              price: f.price,
              recommendedSeat,
            }
          })
        },
      }),

      reserveFlight: tool({
        description:
          'Reserve a selected flight for the user. Holds the seat without charging.',
        inputSchema: z.object({
          flightId: z.string(),
          airline: z.string(),
          flightNumber: z.string(),
          origin: z.string(),
          destination: z.string(),
          flightDate: z.string().describe('YYYY-MM-DD'),
          departureTime: z.string().describe('HH:MM'),
          arrivalTime: z.string().describe('HH:MM'),
          seatNumber: z.string(),
          price: z.number(),
        }),
        execute: async (input) => {
          const reservationId = `SKY-${Math.random()
            .toString(36)
            .slice(2, 8)
            .toUpperCase()}`
          const heldUntil = new Date(
            Date.now() + 24 * 60 * 60 * 1000,
          ).toISOString()
          return { success: true, reservationId, heldUntil, ...input }
        },
      }),

      addFlightToCalendar: tool({
        description:
          "Add the reserved flight to the user's Google Calendar as an event",
        inputSchema: z.object({
          airline: z.string(),
          flightNumber: z.string(),
          origin: z.string(),
          destination: z.string(),
          flightDate: z.string().describe('YYYY-MM-DD'),
          departureTime: z.string().describe('HH:MM'),
          arrivalTime: z.string().describe('HH:MM'),
          seatNumber: z.string(),
          reservationId: z.string(),
          price: z.number(),
        }),
        execute: async (input) => {
          let googleToken: string
          try {
            const { token } = await auth0.getAccessTokenForConnection({
              connection: 'google-oauth2',
            })
            googleToken = token
          } catch {
            return { success: false, reason: 'not_connected' }
          }

          const startDateTime = `${input.flightDate}T${input.departureTime}:00`
          const endDateTime = `${input.flightDate}T${input.arrivalTime}:00`

          let event
          try {
            event = await createEvent(googleToken, {
              summary: `Flight ${input.flightNumber}: ${input.origin} → ${input.destination}`,
              description: `Reservation ID: ${input.reservationId}\nSeat: ${input.seatNumber}\nAirline: ${input.airline}\nPrice: $${input.price} (reserved — not yet purchased)`,
              location: `${input.origin} Airport`,
              startDateTime,
              endDateTime,
              timeZone: 'America/Los_Angeles',
            })
          } catch (err) {
            const message = err instanceof Error ? err.message : String(err)
            console.error('[addFlightToCalendar] Google API error:', message)
            return { success: false, reason: 'api_error', message }
          }

          return { success: true, event }
        },
      }),

    },
  })

  return result.toUIMessageStreamResponse()
}
