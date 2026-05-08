import { streamText, convertToModelMessages, tool, stepCountIs } from 'ai'
import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { z } from 'zod'
import { NextRequest } from 'next/server'
import { auth0 } from '@/lib/auth0'
import {
  listEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from '@/lib/google-calendar'

const google = createGoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY })

const NOT_CONNECTED_MESSAGE =
  "It looks like you haven't connected your Google Calendar yet. Head over to the **Settings** page to connect your account, then come back to chat with me about your schedule!"

export async function POST(request: NextRequest) {
  const session = await auth0.getSession()
  if (!session) {
    return new Response('Unauthorized', { status: 401 })
  }

  let googleToken: string
  try {
    const { token } = await auth0.getAccessTokenForConnection({
      connection: 'google-oauth2',
    })
    googleToken = token
  } catch {
    return Response.json({
      role: 'assistant',
      content: NOT_CONNECTED_MESSAGE,
      notConnected: true,
    })
  }

  const body = await request.json()
  const messages = body.messages ?? []
  const timezone: string = body.timezone ?? 'UTC'
  const currentTime: string = body.currentTime ?? new Date().toISOString()
  const modelMessages = await convertToModelMessages(messages)

  const result = streamText({
    model: google('gemini-flash-latest'),
    stopWhen: stepCountIs(5),
    system: `You are a friendly and efficient calendar assistant named Cal. You help users manage their Google Calendar by creating, reading, updating, and deleting events.

When the user asks to add, schedule, or create an event, use the createEvent tool.
When the user asks to see, list, or show events, use the listEvents tool.
When the user asks to update, edit, or change an event, first list events to find the right event ID, then use the updateEvent tool.
When the user asks to cancel, delete, or remove an event, first list events to find the right event ID, then use the deleteEvent tool.

Always confirm with the user after successfully performing an action. Be concise and helpful.
User's timezone: ${timezone}
Current time: ${currentTime}`,
    messages: modelMessages,
    tools: {
      listEvents: tool({
        description: 'List upcoming calendar events within an optional time range',
        inputSchema: z.object({
          maxResults: z
            .number()
            .optional()
            .default(10)
            .describe('Maximum number of events to return'),
          timeMin: z
            .string()
            .optional()
            .describe('Start of time range in ISO 8601 format'),
          timeMax: z
            .string()
            .optional()
            .describe('End of time range in ISO 8601 format'),
        }),
        execute: async ({ maxResults, timeMin, timeMax }) => {
          const events = await listEvents(googleToken, {
            maxResults,
            timeMin,
            timeMax,
          })
          return events.length === 0
            ? 'No events found in the specified range.'
            : events
        },
      }),

      createEvent: tool({
        description: "Create a new event on the user's primary Google Calendar",
        inputSchema: z.object({
          summary: z.string().describe('The title of the event'),
          description: z
            .string()
            .optional()
            .describe('Optional description or notes'),
          location: z.string().optional().describe('Optional event location'),
          startDateTime: z
            .string()
            .describe(
              'Event start time in ISO 8601 format (e.g. 2025-06-01T14:00:00)'
            ),
          endDateTime: z.string().describe('Event end time in ISO 8601 format'),
          timeZone: z
            .string()
            .optional()
            .default(timezone)
            .describe('IANA timezone name'),
        }),
        execute: async (input) => {
          const event = await createEvent(googleToken, {
            ...input,
            timeZone: input.timeZone ?? timezone,
          })
          return { success: true, event }
        },
      }),

      updateEvent: tool({
        description: 'Update an existing calendar event by its ID',
        inputSchema: z.object({
          eventId: z.string().describe('The ID of the event to update'),
          summary: z.string().optional().describe('New event title'),
          description: z.string().optional().describe('New description'),
          location: z.string().optional().describe('New location'),
          startDateTime: z
            .string()
            .optional()
            .describe('New start time in ISO 8601 format'),
          endDateTime: z
            .string()
            .optional()
            .describe('New end time in ISO 8601 format'),
          timeZone: z.string().optional().describe('IANA timezone name'),
        }),
        execute: async (input) => {
          const event = await updateEvent(googleToken, {
            ...input,
            timeZone: input.timeZone ?? timezone,
          })
          return { success: true, event }
        },
      }),

      deleteEvent: tool({
        description: 'Delete a calendar event by its ID',
        inputSchema: z.object({
          eventId: z.string().describe('The ID of the event to delete'),
        }),
        execute: async ({ eventId }) => {
          await deleteEvent(googleToken, eventId)
          return { success: true, eventId }
        },
      }),
    },
  })

  return result.toUIMessageStreamResponse()
}
