import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Plane,
  Shield,
  Sparkles,
  Key,
  ArrowRight,
  Bot,
  Lock,
  Zap,
  Calendar,
  Clock,
} from 'lucide-react'

const techStack = [
  {
    name: 'Auth0',
    description:
      'Enterprise-grade authentication. Handles login, session management, and secure token storage so your travelers can focus on booking, not passwords.',
    icon: Shield,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10 border-orange-400/20',
    iconBg: 'bg-orange-400/15 border border-orange-400/20',
    badge: 'Identity Platform',
  },
  {
    name: 'Auth0 Token Vault',
    description:
      'Securely stores third-party OAuth tokens on behalf of your users. Connect Google Calendar once — Token Vault keeps credentials fresh automatically.',
    icon: Key,
    color: 'text-violet-400',
    bg: 'bg-violet-400/10 border-violet-400/20',
    iconBg: 'bg-violet-400/15 border border-violet-400/20',
    badge: 'Token Management',
  },
  {
    name: 'Anthropic',
    description:
      "Anthropic's most capable AI model. Powers the natural-language booking assistant — understand intent, find flights, and handle reservations conversationally.",
    icon: Sparkles,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10 border-blue-400/20',
    iconBg: 'bg-blue-400/15 border border-blue-400/20',
    badge: 'AI Model',
  },
  {
    name: 'Next.js 16',
    description:
      'The latest React framework with App Router, Server Components, and API Routes. Delivers a fast, full-stack booking experience with minimal boilerplate.',
    icon: Zap,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10 border-emerald-400/20',
    iconBg: 'bg-emerald-400/15 border border-emerald-400/20',
    badge: 'Framework',
  },
]

const features = [
  {
    icon: Bot,
    title: 'AI-Powered Booking',
    description:
      'Chat with Sky to search flights, compare options, and reserve your seat — all in plain English, no forms required.',
    iconColor: 'text-violet-400',
    iconBg: 'bg-violet-400/10',
  },
  {
    icon: Lock,
    title: 'Zero-Trust Security',
    description:
      'Every route is protected. Your Google tokens are encrypted in Auth0 Token Vault — never exposed to the app.',
    iconColor: 'text-orange-400',
    iconBg: 'bg-orange-400/10',
  },
  {
    icon: Calendar,
    title: 'Google Calendar Sync',
    description:
      'Connect once via OAuth and Sky can add your flights directly to your Google Calendar in real-time.',
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-400/10',
  },
  {
    icon: Clock,
    title: 'Reserve Now, Buy Later',
    description:
      'Hold your preferred flight for up to 24 hours without committing. Take your time deciding before purchasing.',
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-400/10',
  },
]

export default function HomePage() {
  return (
    <div className='min-h-screen flex flex-col bg-background'>
      {/* Nav */}
      <nav className='border-b border-border/30 bg-background/60 backdrop-blur-xl sticky top-0 z-50'>
        <div className='max-w-6xl mx-auto px-6 h-16 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center shadow-md shadow-primary/30'>
              <Plane className='w-4 h-4 text-white' />
            </div>
            <span className='font-semibold text-foreground tracking-tight'>
              SkyRoute
            </span>
          </div>
          <div className='flex items-center gap-3'>
            <Link href='/auth/login?returnTo=/calendar'>
              <Button
                variant='ghost'
                size='sm'
                className='text-muted-foreground hover:text-foreground'
              >
                Sign In
              </Button>
            </Link>
            <Link href='/auth/login?returnTo=/calendar'>
              <Button
                size='sm'
                className='bg-gradient-to-r from-primary to-violet-600 text-white border-0 shadow-md shadow-primary/20 hover:shadow-primary/35 hover:opacity-90 transition-all duration-200'
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className='relative flex-1 flex flex-col items-center justify-center text-center px-6 py-28 overflow-hidden'>
        {/* Animated aurora background */}
        <div className='absolute inset-0 -z-10 overflow-hidden'>
          <div className='absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,oklch(0.511_0.262_277_/_0.10),transparent)]' />
          <div className='absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/8 blur-[100px] animate-aurora' />
          <div className='absolute top-1/2 left-[15%] w-[500px] h-[500px] rounded-full bg-violet-500/6 blur-[100px] animate-aurora-delay' />
          <div className='absolute top-1/3 right-[10%] w-[420px] h-[420px] rounded-full bg-blue-500/5 blur-[80px] animate-aurora-slow' />
        </div>

        <Badge
          variant='secondary'
          className='mb-6 gap-1.5 px-3 py-1 text-xs font-medium border border-primary/25 bg-primary/6 text-primary'
        >
          <Sparkles className='w-3 h-3' />
          Powered by Anthropic + Auth0 Token Vault
        </Badge>

        <h1 className='text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground mb-6 max-w-4xl leading-[1.08]'>
          Book your next flight,{' '}
          <span className='bg-gradient-to-r from-primary via-violet-400 to-blue-400 bg-clip-text text-transparent'>
            AI-powered
          </span>{' '}
          and{' '}
          <span className='bg-gradient-to-r from-violet-400 via-primary to-violet-600 bg-clip-text text-transparent'>
            secured
          </span>
        </h1>

        <p className='text-lg sm:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed'>
          Chat with Sky, your AI travel assistant, to find and reserve flights
          in plain English. Your credentials stay encrypted in Auth0 Token
          Vault, never touching your app.
        </p>

        <div className='flex flex-col sm:flex-row gap-3 items-center'>
          {/* Shimmer gradient border CTA */}
          <div className='p-[2px] rounded-[9px] bg-gradient-to-r from-primary via-violet-400 to-blue-400 animate-shimmer-border shadow-lg shadow-primary/20'>
            <Link href='/auth/login?returnTo=/calendar'>
              <Button
                size='lg'
                className='gap-2 px-8 h-12 text-base rounded-[7px] bg-background hover:bg-muted/70 text-foreground border-0 transition-colors duration-200'
              >
                Start Booking
                <ArrowRight className='w-4 h-4' />
              </Button>
            </Link>
          </div>
          <Link href='#how-it-works'>
            <Button
              variant='outline'
              size='lg'
              className='h-12 text-base px-8 border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-all duration-200'
            >
              See How It Works
            </Button>
          </Link>
        </div>

        {/* Social proof badges */}
        <div className='mt-12 flex flex-wrap items-center justify-center gap-2'>
          {['Auth0', 'Anthropic', 'Next.js 16', 'Token Vault'].map((tech) => (
            <Badge
              key={tech}
              variant='outline'
              className='text-xs px-3 py-1 border-border/40 text-muted-foreground'
            >
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className='py-24 px-6'>
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-16'>
            <Badge variant='secondary' className='mb-4 border border-border/50'>
              Features
            </Badge>
            <h2 className='text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4'>
              Everything you need in one place
            </h2>
            <p className='text-muted-foreground text-lg max-w-xl mx-auto'>
              A complete demonstration of modern auth, AI, and calendar
              integration — built with production-ready patterns.
            </p>
          </div>

          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4'>
            {features.map((feature) => (
              <Card
                key={feature.title}
                className='group border-border/40 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300 ease-out cursor-default'
              >
                <CardHeader className='pb-3'>
                  <div
                    className={`w-11 h-11 rounded-xl ${feature.iconBg} flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
                  </div>
                  <CardTitle className='text-base font-semibold'>
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-sm text-muted-foreground leading-relaxed'>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id='how-it-works' className='py-24 px-6 bg-muted/20'>
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-16'>
            <Badge variant='secondary' className='mb-4 border border-border/50'>
              Tech Stack
            </Badge>
            <h2 className='text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4'>
              Built on best-in-class tools
            </h2>
            <p className='text-muted-foreground text-lg max-w-xl mx-auto'>
              Each technology was chosen for a specific reason. Here&apos;s how
              they work together.
            </p>
          </div>

          <div className='grid sm:grid-cols-2 gap-5'>
            {techStack.map((tech) => (
              <Card
                key={tech.name}
                className={`group border ${tech.bg} transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 cursor-default`}
              >
                <CardHeader>
                  <div className='flex items-start justify-between'>
                    <div className='flex items-center gap-3'>
                      <div
                        className={`w-11 h-11 rounded-xl ${tech.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                      >
                        <tech.icon className={`w-5 h-5 ${tech.color}`} />
                      </div>
                      <div>
                        <CardTitle className='text-base font-semibold'>
                          {tech.name}
                        </CardTitle>
                      </div>
                    </div>
                    <Badge
                      variant='outline'
                      className='text-xs shrink-0 border-border/40'
                    >
                      {tech.badge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className='text-sm text-muted-foreground leading-relaxed'>
                    {tech.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className='py-24 px-6 relative overflow-hidden'>
        <div className='absolute inset-0 -z-10'>
          <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-primary/6 blur-[100px]' />
        </div>
        <div className='max-w-2xl mx-auto text-center'>
          <div className='w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 animate-float shadow-lg shadow-primary/10'>
            <Plane className='w-8 h-8 text-primary' />
          </div>
          <h2 className='text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4'>
            Ready to fly smarter?
          </h2>
          <p className='text-muted-foreground text-lg mb-8'>
            Sign in with Auth0, connect your Google Calendar, and let Sky find
            your perfect flight.
          </p>
          <Link href='/auth/login?returnTo=/calendar'>
            <Button
              size='lg'
              className='gap-2 px-10 h-12 text-base bg-gradient-to-r from-primary to-violet-600 text-white border-0 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:opacity-90 transition-all duration-200'
            >
              Open SkyRoute
              <ArrowRight className='w-4 h-4' />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-t border-border/30 py-8 px-6'>
        <div className='max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground'>
          <div className='flex items-center gap-2'>
            <div className='w-6 h-6 rounded bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center shadow-sm shadow-primary/20'>
              <Plane className='w-3 h-3 text-white' />
            </div>
            <span className='font-medium text-foreground/70'>SkyRoute</span>
          </div>
          <p>
            Built with Auth0 &middot; Anthropic &middot; Next.js &middot; Token
            Vault
          </p>
        </div>
      </footer>
    </div>
  )
}
