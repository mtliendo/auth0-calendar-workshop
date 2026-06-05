# Schedule, Secured — Workshop

A hands-on workshop application demonstrating how to combine **Auth0**, **Auth0 Token Vault**, **Google Gemini**, and **Next.js 16** to build a secure, AI-powered calendar assistant.

## What You'll Learn

By the end of this workshop you will have built an application that:

- Authenticates users with **Auth0** using the `@auth0/nextjs-auth0` v4 SDK
- Connects a user's **Google Calendar** via **Auth0 Token Vault** — without your app ever storing Google credentials
- Lets users manage calendar events through a **natural-language AI chat** powered by Anthropic
- Protects routes and API endpoints using session-based auth

---

## Tech Stack

| Technology                            | Role                                                   |
| ------------------------------------- | ------------------------------------------------------ |
| Next.js 16 (App Router)               | Framework — server components, API routes, `proxy.ts`  |
| Auth0 / nextjs-auth0 v4               | Authentication & session management                    |
| Auth0 Token Vault                     | Secure storage & retrieval of third-party OAuth tokens |
| Google Gemini (`gemini-flash-latest`) | AI model powering the calendar assistant               |
| Vercel AI SDK v6                      | Streaming AI responses and tool calling                |
| shadcn/ui + Tailwind v4               | UI components                                          |

---

## Prerequisites

Before starting the workshop, make sure you have:

- **Node.js 18+** and **pnpm** installed
- An **Auth0 account** — [sign up free](https://auth0.com/signup)
- A **Google Cloud project** with the Google Calendar API enabled
- A **Gemini API key** — [get one from Google AI Studio](https://aistudio.google.com/)

---

## Setup

### 1. Clone and install

```bash
git clone <repo-url>
cd auth0-calendar-workshop
pnpm install
```

### 2. Configure environment variables

Copy the example and fill in your values:

```bash
cp .env.local.example .env.local
```

```bash
# .env.local

GEMINI_API_KEY=           # Your Google AI Studio API key
APP_BASE_URL=http://localhost:3000

AUTH0_DOMAIN=             # e.g. your-tenant.us.auth0.com
AUTH0_CLIENT_ID=          # From your Auth0 Regular Web Application
AUTH0_CLIENT_SECRET=      # From your Auth0 Regular Web Application
AUTH0_SECRET=             # Run: openssl rand -hex 32
```

### 3. Configure Auth0

In your [Auth0 Dashboard](https://manage.auth0.com), create a **Regular Web Application** and set:

- **Allowed Callback URLs:** `http://localhost:3000/auth/callback`
- **Allowed Logout URLs:** `http://localhost:3000`
- **Allowed Web Origins:** `http://localhost:3000`

### 4. Set up Token Vault

Token Vault is how Auth0 securely stores your users' Google OAuth tokens so your app never handles them directly.

1. In the Auth0 Dashboard, go to **Actions → Token Vault**
2. Enable Token Vault for your tenant
3. Add a **Google OAuth 2.0** connection and provide your Google OAuth client ID and secret
4. Enable the Google connection on your application

> **Why Token Vault?** Without it, your app would need to store Google refresh tokens in your own database — a security liability. Token Vault encrypts and manages them on your behalf, with automatic refresh.

### 5. Run the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Workshop Flow

### Step 1 — Home Page

The landing page explains the app and its tech stack. Click **Get Started** to begin the auth flow.

### Step 2 — Sign In

Auth0 Universal Login handles authentication. After signing in you land on the Calendar page.

### Step 3 — Connect Google Calendar (Settings)

Navigate to **Settings** and click **Connect Google Calendar**. This triggers the Token Vault OAuth flow — Auth0 redirects to Google, the user consents, and Auth0 stores the tokens. Your app receives only a short-lived access token on demand via:

```ts
const { token } = await auth0.getAccessTokenForConnection({
  connection: 'google-oauth2',
})
```

### Step 4 — Add Events

With Google connected, you can:

- **Manually** fill out the Add Event form
- **Chat with Cal**, the AI assistant, in plain English

Try prompts like:

- _"What's on my calendar this week?"_
- _"Schedule a team standup tomorrow at 10am"_
- _"Move my 3pm meeting to 4pm"_
- _"Cancel my Friday lunch"_

---

## Project Structure

```
app/
  page.tsx                  # Home / landing page
  calendar/
    page.tsx                # Server shell — auth + connection check
    CalendarClient.tsx      # Client component — form + AI chat UI
  settings/
    page.tsx                # Server shell — auth + connection check
    SettingsClient.tsx      # Client component — Google connect UI
  api/
    ai/route.ts             # Gemini streaming endpoint with calendar tools
    calendar/route.ts       # Google Calendar CRUD API routes
    connection-status/      # Check if Google is connected
lib/
  auth0.ts                  # Auth0Client with Token Vault config
  google-calendar.ts        # Typed wrappers for Google Calendar REST API
proxy.ts                    # Next.js 16 auth middleware (replaces middleware.ts)
```

---

## Key Code Concepts

### Auth0 Client with Token Vault enabled

```ts
// lib/auth0.ts
export const auth0 = new Auth0Client({
  enableConnectAccountEndpoint: true,
  authorizationParameters: {
    scope:
      'openid profile email offline_access https://www.googleapis.com/auth/calendar',
  },
  async onCallback(err, ctx, session) {
    const appBaseUrl = ctx.appBaseUrl ?? process.env.APP_BASE_URL
    return NextResponse.redirect(new URL(ctx.returnTo ?? '/', appBaseUrl))
  },
})
```

### Getting a Google token from Token Vault

```ts
const { token } = await auth0.getAccessTokenForConnection({
  connection: 'google-oauth2',
})
// Use `token` as a Bearer token for Google Calendar API calls
```

### AI tool calling with Vercel AI SDK v6

```ts
const result = streamText({
  model: google('gemini-flash-latest'),
  tools: {
    createEvent: tool({
      description: 'Create a calendar event',
      inputSchema: z.object({ summary: z.string(), startDateTime: z.string(), ... }),
      execute: async (input) => createEvent(googleToken, input),
    }),
  },
  stopWhen: stepCountIs(5), // allow tool call → result → follow-up text
})

return result.toUIMessageStreamResponse()
```

---

## Resources

- [Auth0 Next.js SDK docs](https://auth0.com/docs/libraries/nextjs)
- [Auth0 Token Vault docs](https://auth0.com/docs/secure/tokens/token-vault)
- [Vercel AI SDK docs](https://ai-sdk.dev/docs)
- [Google Calendar REST API](https://developers.google.com/calendar/api/v3/reference)
- [Next.js 16 docs](https://nextjs.org/docs)
