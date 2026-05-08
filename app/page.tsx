import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Calendar,
  Shield,
  Sparkles,
  Key,
  ArrowRight,
  Bot,
  Lock,
  Zap,
  Globe,
} from 'lucide-react'

const techStack = [
  {
    name: 'Auth0',
    description:
      'Enterprise-grade authentication and authorization. Handles login, session management, and secure token storage so you can focus on building.',
    icon: Shield,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10 border-orange-400/20',
    badge: 'Identity Platform',
  },
  {
    name: 'Auth0 Token Vault',
    description:
      'Securely stores third-party OAuth tokens on behalf of your users. Connect Google Calendar once — Token Vault keeps credentials fresh automatically.',
    icon: Key,
    color: 'text-violet-400',
    bg: 'bg-violet-400/10 border-violet-400/20',
    badge: 'Token Management',
  },
  {
    name: 'Google Gemini',
    description:
      "Google's most capable AI model. Powers the natural-language calendar assistant — understand intent, create events, and answer questions conversationally.",
    icon: Sparkles,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10 border-blue-400/20',
    badge: 'AI Model',
  },
  {
    name: 'Next.js 16',
    description:
      'The latest React framework with App Router, Server Components, and API Routes. Delivers a fast, full-stack experience with minimal boilerplate.',
    icon: Zap,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10 border-emerald-400/20',
    badge: 'Framework',
  },
]

const features = [
  {
    icon: Bot,
    title: 'AI-Powered Scheduling',
    description:
      'Chat naturally with Gemini to create, edit, and delete calendar events. No forms needed.',
  },
  {
    icon: Lock,
    title: 'Zero-Trust Security',
    description:
      'Every route is protected. Your Google tokens are encrypted in Auth0 Token Vault — never exposed to the app.',
  },
  {
    icon: Globe,
    title: 'Google Calendar Sync',
    description:
      'Connect once via OAuth and your real Google Calendar is always in sync. Read, write, and modify events in real-time.',
  },
  {
    icon: Calendar,
    title: 'Manual + AI Entry',
    description:
      'Prefer filling out a form? Use the manual event creator alongside the AI chat — same calendar, your choice.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Nav */}
      <nav className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Calendar className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">
              Schedule, Secured
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login?returnTo=/calendar">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/login?returnTo=/calendar">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex-1 flex flex-col items-center justify-center text-center px-6 py-28 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <Badge
          variant="secondary"
          className="mb-6 gap-1.5 px-3 py-1 text-xs font-medium"
        >
          <Sparkles className="w-3 h-3" />
          Powered by Google Gemini + Auth0 Token Vault
        </Badge>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground mb-6 max-w-4xl">
          Your calendar,{' '}
          <span className="text-primary">
            secured
          </span>{' '}
          and{' '}
          <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
            AI-powered
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          Chat with an AI assistant to manage your Google Calendar — create,
          edit, and delete events in plain English. Your credentials stay
          encrypted in Auth0 Token Vault, never touching your app.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <Link href="/auth/login?returnTo=/calendar">
            <Button size="lg" className="gap-2 px-8 h-12 text-base">
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button
              variant="outline"
              size="lg"
              className="h-12 text-base px-8"
            >
              See How It Works
            </Button>
          </Link>
        </div>

        {/* Social proof badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {['Auth0', 'Google Gemini', 'Next.js 16', 'Token Vault'].map(
            (tech) => (
              <Badge key={tech} variant="outline" className="text-xs px-3 py-1">
                {tech}
              </Badge>
            )
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              Everything you need in one place
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A complete demonstration of modern auth, AI, and calendar
              integration — built with production-ready patterns.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border-border/50 bg-card/60 backdrop-blur-sm"
              >
                <CardHeader className="pb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Tech Stack
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              Built on best-in-class tools
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Each technology was chosen for a specific reason. Here&apos;s how
              they work together.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {techStack.map((tech) => (
              <Card
                key={tech.name}
                className={`border ${tech.bg} transition-all hover:shadow-lg hover:shadow-primary/5`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg bg-background/60 flex items-center justify-center`}
                      >
                        <tech.icon className={`w-5 h-5 ${tech.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{tech.name}</CardTitle>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs shrink-0">
                      {tech.badge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tech.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Ready to schedule smarter?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Sign in with Auth0, connect your Google Calendar, and start chatting
            with your AI scheduling assistant.
          </p>
          <Link href="/auth/login?returnTo=/calendar">
            <Button size="lg" className="gap-2 px-10 h-12 text-base">
              Open the App
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <Calendar className="w-3 h-3 text-primary-foreground" />
            </div>
            <span>Schedule, Secured</span>
          </div>
          <p>
            Built with Auth0 &middot; Google Gemini &middot; Next.js &middot;
            Token Vault
          </p>
        </div>
      </footer>
    </div>
  )
}
