'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Plane,
  CheckCircle2,
  ChevronLeft,
  Key,
  LogOut,
  Mail,
  Shield,
  User,
  XCircle,
} from 'lucide-react'
import Link from 'next/link'

type UserProfile = {
  name?: string
  email?: string
  picture?: string
  sub?: string
}

type Props = {
  user: UserProfile
  googleConnected: boolean
}

export function SettingsClient({ user, googleConnected }: Props) {
  const userInitials = user.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U'

  return (
    <div className="min-h-screen bg-background">
      {/* Topbar */}
      <header className="border-b border-border/20 bg-background/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/calendar">
              <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground">
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center shadow-sm shadow-primary/25">
                <Plane className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-sm tracking-tight">SkyRoute</span>
            </div>
            <Separator orientation="vertical" className="h-5" />
            <span className="text-sm font-medium text-muted-foreground">
              Settings
            </span>
          </div>
          <Link href="/auth/logout">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and connected services.
          </p>
        </div>

        {/* Profile Card */}
        <Card className="overflow-hidden border-border/50">
          {/* Gradient banner */}
          <div className="h-16 bg-gradient-to-br from-primary/12 via-violet-500/6 to-blue-500/4" />
          <CardHeader className="-mt-8 pb-4">
            <div className="flex items-end gap-4 mb-3">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary/15 blur-md scale-110" />
                <Avatar className="h-16 w-16 relative ring-2 ring-background shadow-lg">
                  <AvatarImage src={user.picture} alt={user.name ?? 'User'} />
                  <AvatarFallback className="text-lg bg-gradient-to-br from-primary/20 to-violet-500/10 text-primary font-semibold">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
            <CardTitle className="flex items-center gap-2 text-base">
              <User className="w-4 h-4 text-primary" />
              Profile
            </CardTitle>
            <CardDescription>Your Auth0 account information.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 mb-5">
              <p className="font-semibold text-foreground">{user.name}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-3.5 h-3.5" />
                {user.email}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                <Shield className="w-3 h-3" />
                {user.sub}
              </div>
            </div>

            <Separator className="mb-5" />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Auth0 Session
                </p>
                <p className="text-xs text-muted-foreground">
                  You are authenticated via Auth0 Universal Login.
                </p>
              </div>
              <Badge
                variant="secondary"
                className="gap-1.5 text-emerald-600 bg-emerald-400/10 border border-emerald-400/20"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Google Calendar Connection */}
        <Card
          className={
            googleConnected
              ? 'border-emerald-400/30 bg-emerald-400/5'
              : 'border-amber-400/30 bg-amber-400/5'
          }
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Key className="w-4 h-4 text-primary" />
              Google Calendar
              {googleConnected ? (
                <Badge
                  variant="outline"
                  className="ml-auto text-emerald-600 border-emerald-400/40 bg-emerald-400/5 gap-1"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  Connected
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="ml-auto text-amber-600 border-amber-400/40 bg-amber-400/5 gap-1"
                >
                  <XCircle className="w-3 h-3" />
                  Not connected
                </Badge>
              )}
            </CardTitle>
            <CardDescription>
              {googleConnected
                ? 'Your Google Calendar is linked via Auth0 Token Vault. Your credentials are encrypted and managed securely — this app never stores your Google tokens directly.'
                : 'Connect your Google account to enable calendar management. Auth0 Token Vault will securely store your tokens, keeping them encrypted and automatically refreshed.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {googleConnected ? (
              <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-4 space-y-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm">
                    <p className="font-medium text-foreground">
                      Token Vault Active
                    </p>
                    <p className="text-muted-foreground">
                      Auth0 Token Vault is securely managing your Google OAuth
                      tokens. Access tokens are automatically refreshed — you
                      never need to re-authorize.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-amber-400/20 bg-amber-400/5 p-4 space-y-2">
                <div className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm">
                    <p className="font-medium text-foreground">
                      Secured by Auth0 Token Vault
                    </p>
                    <p className="text-muted-foreground">
                      When you connect, Auth0 Token Vault will encrypt and store
                      your Google refresh token. This app never has direct
                      access to your credentials.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/auth/connect?connection=google-oauth2&returnTo=/settings"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-gradient-to-r from-primary to-violet-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:opacity-90 shadow-md shadow-primary/20 hover:shadow-primary/30"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                {googleConnected ? 'Reconnect Google' : 'Connect Google Calendar'}
              </a>

              {googleConnected && (
                <Link href="/calendar">
                  <Button variant="outline" className="w-full sm:w-auto gap-2 border-border/50 hover:border-border">
                    <Plane className="w-4 h-4" />
                    Start Booking
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Token Vault explainer */}
        <Card className="bg-muted/20 border-border/40">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              How Auth0 Token Vault Works
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <div className="flex items-start gap-4">
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-sm shadow-primary/25">
                1
              </span>
              <p>
                You click{' '}
                <strong className="text-foreground">Connect Google Calendar</strong>{' '}
                and are redirected to Google&apos;s OAuth consent screen via
                Auth0.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-sm shadow-primary/25">
                2
              </span>
              <p>
                After you grant access, Auth0 intercepts the Google refresh
                token and stores it encrypted in{' '}
                <strong className="text-foreground">Token Vault</strong> — it
                never reaches this app.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-sm shadow-primary/25">
                3
              </span>
              <p>
                When you use the AI assistant or add events, this app requests
                a fresh Google access token from Token Vault via the Auth0
                Management API — scoped, short-lived, and secure.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
