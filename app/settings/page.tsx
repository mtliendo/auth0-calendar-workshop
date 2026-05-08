import { redirect } from 'next/navigation'
import { auth0 } from '@/lib/auth0'
import { SettingsClient } from './SettingsClient'

export default async function SettingsPage() {
  const session = await auth0.getSession()

  if (!session) {
    redirect('/auth/login?returnTo=/settings')
  }

  let googleConnected = false
  try {
    await auth0.getAccessTokenForConnection({ connection: 'google-oauth2' })
    googleConnected = true
  } catch {
    googleConnected = false
  }

  return (
    <SettingsClient
      user={session.user}
      googleConnected={googleConnected}
    />
  )
}
