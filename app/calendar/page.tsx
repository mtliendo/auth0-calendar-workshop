import { redirect } from 'next/navigation'
import { auth0 } from '@/lib/auth0'
import { CalendarClient } from './CalendarClient'

export default async function CalendarPage() {
  const session = await auth0.getSession()

  if (!session) {
    redirect('/auth/login?returnTo=/calendar')
  }

  let googleConnected = false
  try {
    await auth0.getAccessTokenForConnection({ connection: 'google-oauth2' })
    googleConnected = true
  } catch {
    googleConnected = false
  }

  return (
    <CalendarClient
      user={session.user}
      googleConnected={googleConnected}
    />
  )
}
