'use client'

import { useState, useRef, useEffect } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Calendar,
  Bot,
  Send,
  Plus,
  Settings,
  LogOut,
  AlertCircle,
  Loader2,
  User,
  Clock,
  MapPin,
  FileText,
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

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

type EventFormData = {
  summary: string
  description: string
  location: string
  startDateTime: string
  endDateTime: string
}

const initialForm: EventFormData = {
  summary: '',
  description: '',
  location: '',
  startDateTime: '',
  endDateTime: '',
}

function toISOLocal(dateTimeLocal: string) {
  if (!dateTimeLocal) return ''
  return new Date(dateTimeLocal).toISOString()
}

export function CalendarClient({ user, googleConnected }: Props) {
  const [form, setForm] = useState<EventFormData>(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)
  const [chatInput, setChatInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/ai' }),
  })

  const isLoading = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitMessage(null)

    try {
      const res = await fetch('/api/calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          summary: form.summary,
          description: form.description || undefined,
          location: form.location || undefined,
          startDateTime: toISOLocal(form.startDateTime),
          endDateTime: toISOLocal(form.endDateTime),
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error ?? 'Failed to create event')
      }

      setForm(initialForm)
      setSubmitMessage({ type: 'success', text: 'Event created successfully!' })
    } catch (err) {
      setSubmitMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to create event',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim() || isLoading) return
    sendMessage(
      { text: chatInput },
      {
        body: {
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          currentTime: new Date().toISOString(),
        },
      }
    )
    setChatInput('')
  }

  const userInitials = user.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U'

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Topbar */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Calendar className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold hidden sm:block">
                Schedule, Secured
              </span>
            </Link>
            <Separator orientation="vertical" className="h-6 hidden sm:block" />
            <Badge variant="secondary" className="hidden sm:flex gap-1">
              <Calendar className="w-3 h-3" />
              Calendar
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            {!googleConnected && (
              <Link href="/settings">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 text-amber-600 border-amber-400/40 bg-amber-400/5 hover:bg-amber-400/10"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Connect Google</span>
                </Button>
              </Link>
            )}
            {googleConnected && (
              <Badge
                variant="outline"
                className="gap-1.5 text-emerald-600 border-emerald-400/40 bg-emerald-400/5 hidden sm:flex"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Google Connected
              </Badge>
            )}
            <Link href="/settings">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Settings className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/auth/logout">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <LogOut className="w-4 h-4" />
              </Button>
            </Link>
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.picture} alt={user.name ?? 'User'} />
              <AvatarFallback className="text-xs bg-primary/10 text-primary">
                {userInitials}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-1">
            Welcome back, {user.name?.split(' ')[0] ?? 'there'}
          </h1>
          <p className="text-muted-foreground">
            {googleConnected
              ? 'Your Google Calendar is connected. Add events manually or chat with your AI assistant.'
              : 'Connect your Google Calendar in Settings to get started.'}
          </p>
        </div>

        <Tabs
          defaultValue={googleConnected ? 'ai' : 'manual'}
          className="space-y-6"
        >
          <TabsList className="grid w-full sm:w-auto sm:inline-grid grid-cols-2 h-10">
            <TabsTrigger
              value="manual"
              className="gap-2"
              disabled={!googleConnected}
            >
              <Plus className="w-4 h-4" />
              Add Event
              {!googleConnected && (
                <Badge
                  variant="outline"
                  className="ml-1 text-xs px-1.5 py-0 h-4"
                >
                  locked
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="ai" className="gap-2">
              <Bot className="w-4 h-4" />
              AI Assistant
            </TabsTrigger>
          </TabsList>

          {/* Manual Add Event Tab */}
          <TabsContent value="manual">
            {!googleConnected ? (
              <Card className="border-amber-400/30 bg-amber-400/5">
                <CardContent className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                  <div className="w-14 h-14 rounded-full bg-amber-400/10 flex items-center justify-center">
                    <AlertCircle className="w-7 h-7 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Google Calendar not connected
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      You need to connect your Google Calendar before you can
                      add events. Head to Settings to get started.
                    </p>
                  </div>
                  <Link href="/settings">
                    <Button className="gap-2">
                      <Settings className="w-4 h-4" />
                      Go to Settings
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Plus className="w-5 h-5 text-primary" />
                      New Calendar Event
                    </CardTitle>
                    <CardDescription>
                      Fill in the details to add an event to your Google
                      Calendar.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAddEvent} className="space-y-4">
                      <div className="space-y-2">
                        <Label
                          htmlFor="summary"
                          className="flex items-center gap-2"
                        >
                          <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                          Event Title *
                        </Label>
                        <Input
                          id="summary"
                          name="summary"
                          placeholder="Team standup, Doctor appointment..."
                          value={form.summary}
                          onChange={handleFormChange}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <Label
                            htmlFor="startDateTime"
                            className="flex items-center gap-2"
                          >
                            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                            Start *
                          </Label>
                          <Input
                            id="startDateTime"
                            name="startDateTime"
                            type="datetime-local"
                            value={form.startDateTime}
                            onChange={handleFormChange}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label
                            htmlFor="endDateTime"
                            className="flex items-center gap-2"
                          >
                            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                            End *
                          </Label>
                          <Input
                            id="endDateTime"
                            name="endDateTime"
                            type="datetime-local"
                            value={form.endDateTime}
                            onChange={handleFormChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="location"
                          className="flex items-center gap-2"
                        >
                          <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                          Location
                        </Label>
                        <Input
                          id="location"
                          name="location"
                          placeholder="Conference room, Zoom link, address..."
                          value={form.location}
                          onChange={handleFormChange}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="description"
                          className="flex items-center gap-2"
                        >
                          <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                          Description
                        </Label>
                        <Textarea
                          id="description"
                          name="description"
                          placeholder="Add notes or agenda..."
                          rows={3}
                          value={form.description}
                          onChange={handleFormChange}
                        />
                      </div>

                      {submitMessage && (
                        <div
                          className={cn(
                            'rounded-lg px-4 py-3 text-sm flex items-center gap-2',
                            submitMessage.type === 'success'
                              ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                              : 'bg-destructive/10 text-destructive border border-destructive/20'
                          )}
                        >
                          {submitMessage.type === 'error' && (
                            <AlertCircle className="w-4 h-4 shrink-0" />
                          )}
                          {submitMessage.text}
                        </div>
                      )}

                      <Button
                        type="submit"
                        className="w-full gap-2"
                        disabled={submitting}
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Creating Event...
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            Add to Calendar
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card className="bg-muted/30 border-dashed">
                  <CardContent className="flex flex-col items-center justify-center h-full py-16 text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">
                        Prefer talking?
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Switch to the AI Assistant tab and describe your event
                        in plain English.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* AI Chat Tab */}
          <TabsContent value="ai" className="space-y-0">
            <Card className="flex flex-col h-[600px]">
              <CardHeader className="border-b border-border/40 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">
                      Cal — AI Assistant
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {googleConnected
                        ? 'Connected to your Google Calendar'
                        : 'Connect Google Calendar in Settings to enable full functionality'}
                    </CardDescription>
                  </div>
                  {googleConnected && (
                    <Badge
                      variant="secondary"
                      className="ml-auto gap-1 text-xs"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Live
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <ScrollArea className="flex-1 p-4">
                {messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-8">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-2">
                        {googleConnected
                          ? "Hi! I'm Cal, your scheduling assistant."
                          : 'Connect Google Calendar to get started'}
                      </h3>
                      <p className="text-sm text-muted-foreground max-w-sm">
                        {googleConnected
                          ? "Try: \"Schedule a meeting tomorrow at 2pm\" or \"What's on my calendar this week?\""
                          : 'Go to Settings to link your Google account, then come back to chat!'}
                      </p>
                    </div>
                    {googleConnected && (
                      <div className="flex flex-wrap gap-2 justify-center">
                        {[
                          "What's on my calendar today?",
                          'Schedule a meeting tomorrow at 3pm',
                          'Add lunch with team on Friday at noon',
                        ].map((suggestion) => (
                          <button
                            key={suggestion}
                            onClick={() => setChatInput(suggestion)}
                            className="text-xs px-3 py-1.5 rounded-full border border-border/60 bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        'flex gap-3',
                        message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                      )}
                    >
                      <div
                        className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        )}
                      >
                        {message.role === 'user' ? (
                          <User className="w-4 h-4" />
                        ) : (
                          <Bot className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                      <div
                        className={cn(
                          'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2',
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground rounded-tr-sm'
                            : 'bg-muted text-foreground rounded-tl-sm'
                        )}
                      >
                        {message.parts.map((part, i) => {
                          if (part.type === 'text') {
                            return (
                              <p key={i} className="whitespace-pre-wrap">
                                {part.text}
                              </p>
                            )
                          }
                          if (
                            part.type === 'dynamic-tool' ||
                            part.type.startsWith('tool-')
                          ) {
                            const toolName =
                              part.type === 'dynamic-tool'
                                ? (part as { toolName: string }).toolName
                                : part.type.replace('tool-', '')
                            return (
                              <p
                                key={i}
                                className="text-xs opacity-60 italic"
                              >
                                Using {toolName}...
                              </p>
                            )
                          }
                          return null
                        })}
                      </div>
                    </div>
                  ))}

                  {isLoading && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3">
                        <div className="flex gap-1 items-center h-4">
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce [animation-delay:0ms]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce [animation-delay:150ms]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce [animation-delay:300ms]" />
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              <div className="border-t border-border/40 p-4">
                <form onSubmit={handleChatSubmit} className="flex gap-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={
                      googleConnected
                        ? 'Ask Cal to schedule, update, or check your calendar...'
                        : 'Connect Google Calendar in Settings to chat...'
                    }
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={isLoading || !chatInput.trim()}
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </form>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
