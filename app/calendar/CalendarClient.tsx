'use client'

import { useState, useRef, useEffect } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Plane,
  Bot,
  Send,
  Settings,
  LogOut,
  AlertCircle,
  Loader2,
  User,
  Trash2,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const STORAGE_KEY = 'skyroute-chat'

const SUGGESTIONS = [
  'I want to fly from Seattle to New York',
  'Find me a flight to JFK next week',
  'I prefer morning departures and window seats',
]

export function CalendarClient() {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [chatInput, setChatInput] = useState('')

  const [savedMessages] = useState(() => {
    if (typeof window === 'undefined') return []
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: '/api/ai' }),
    messages: savedMessages,
  })

  const isLoading = status === 'submitted' || status === 'streaming'

  // Persist messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
      } catch {
        // localStorage unavailable
      }
    }
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleChatSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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

  const handleClearChat = () => {
    setMessages([])
    localStorage.removeItem(STORAGE_KEY)
  }

  const userInitials =  'U'

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Topbar */}
      <header className="border-b border-border/20 bg-background/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center shadow-md shadow-primary/25">
                <Plane className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold hidden sm:block tracking-tight">SkyRoute</span>
            </Link>
            <Separator orientation="vertical" className="h-6 hidden sm:block" />
            <Badge variant="secondary" className="hidden sm:flex gap-1 border border-border/40">
              <Plane className="w-3 h-3" />
              Booking
            </Badge>
          </div>
          
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 flex flex-col">
        {/* Welcome */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-1">
            Welcome back!
           
          </h1>
          
        </div>

        {/* Chat */}
        <Card className="flex flex-col flex-1 min-h-[600px] border-border/40 shadow-sm">
          <CardHeader className="border-b border-border/40 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/20 to-violet-500/10 border border-primary/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base">
                    Sky — AI Travel Assistant
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    Ask me to find and reserve flights for you. I can hold your
                    trip while you decide.
                  </CardDescription>
                </div>
                   
              </div>
              {messages.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearChat}
                  className="gap-1.5 text-muted-foreground hover:text-foreground text-xs"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear
                </Button>
              )}
            </div>
          </CardHeader>

          <ScrollArea className="flex-1 p-4">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-5 py-16">
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl bg-primary/15 blur-2xl scale-150" />
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/10 border border-primary/20 flex items-center justify-center animate-float shadow-lg shadow-primary/10">
                    <Plane className="w-10 h-10 text-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    Hi! I&apos;m Sky, your travel assistant.
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Tell me where you want to go and I&apos;ll find the best
                    flights for you. I can hold your trip while you decide.
                  </p>
                </div>
                <div className="flex flex-col gap-2 w-full max-w-sm">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => setChatInput(s)}
                      className="group text-left text-sm px-4 py-3 rounded-xl border border-border/50 bg-muted/30 text-muted-foreground hover:bg-primary/5 hover:border-primary/30 hover:text-foreground transition-all duration-200 flex items-center justify-between"
                    >
                      <span>{s}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-200 shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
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
                        ? 'bg-gradient-to-br from-primary to-violet-600 shadow-sm shadow-primary/20'
                        : 'bg-muted border border-border/40'
                    )}
                  >
                    {message.role === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  <div
                    className={cn(
                      'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-1',
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-tr-sm'
                        : 'bg-muted border border-border/40 text-foreground rounded-tl-sm'
                    )}
                  >
                    {message.parts.map((part, i) => {
                      if (part.type === 'text') {
                        return (
                          <ReactMarkdown
                            key={i}
                            remarkPlugins={[remarkGfm]}
                            components={{
                              table: ({ children }) => (
                                <div className="overflow-x-auto my-2">
                                  <table className="text-xs border-collapse w-full">{children}</table>
                                </div>
                              ),
                              thead: ({ children }) => (
                                <thead className="bg-muted/60">{children}</thead>
                              ),
                              th: ({ children }) => (
                                <th className="border border-border/50 px-3 py-1.5 text-left font-semibold">{children}</th>
                              ),
                              td: ({ children }) => (
                                <td className="border border-border/50 px-3 py-1.5">{children}</td>
                              ),
                              p: ({ children }) => (
                                <p className="mb-1 last:mb-0">{children}</p>
                              ),
                            }}
                          >
                            {part.text}
                          </ReactMarkdown>
                        )
                      }
                      if (
                        part.type === 'tool-invocation' ||
                        part.type === 'dynamic-tool' ||
                        part.type.startsWith('tool-')
                      ) {
                        const toolName =
                          (
                            part as {
                              type: string
                              toolName?: string
                            }
                          ).toolName ?? part.type.replace('tool-', '')
                        if (toolName === 'triggerGoogleModal') return null
                        return (
                          <p key={i} className="text-xs opacity-60 italic">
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
                  <div className="w-8 h-8 rounded-full bg-muted border border-border/40 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="bg-muted border border-border/40 rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1.5 items-center h-4">
                      <span className="w-2 h-2 rounded-full bg-primary/40 animate-bounce [animation-delay:0ms]" />
                      <span className="w-2 h-2 rounded-full bg-primary/40 animate-bounce [animation-delay:150ms]" />
                      <span className="w-2 h-2 rounded-full bg-primary/40 animate-bounce [animation-delay:300ms]" />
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
                placeholder="Tell Sky where you want to fly..."
                disabled={isLoading}
                className="flex-1 border-border/50 focus-visible:ring-primary/30"
              />
              <Button
                type="submit"
                size="icon"
                disabled={isLoading || !chatInput.trim()}
                className="bg-gradient-to-br from-primary to-violet-600 text-white border-0 shadow-md shadow-primary/20 hover:shadow-primary/35 hover:opacity-90 transition-all duration-200 disabled:opacity-40 disabled:shadow-none"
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
      </main>

    </div>
  )
}
