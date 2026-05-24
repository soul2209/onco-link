'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MessageCircle, Send, ArrowLeft, Plus } from 'lucide-react'
import Link from 'next/link'
import { getMockAIResponse } from '@/lib/mock-ai-responses'

export default function AIChat() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [chats, setChats] = useState<any[]>([])
  const [currentChat, setCurrentChat] = useState<any>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [showNewChat, setShowNewChat] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
      } else {
        setUser(user)
        await loadChats(user.id)
      }
      setIsLoading(false)
    }
    checkAuth()
  }, [router, supabase])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const loadChats = async (userId: string) => {
    const { data } = await supabase
      .from('chats')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
    
    if (data) {
      setChats(data)
      if (data.length > 0) {
        await loadMessages(data[0].id)
        setCurrentChat(data[0])
      }
    }
  }

  const loadMessages = async (chatId: string) => {
    const { data } = await supabase
      .from('messages')
      .select('*')
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true })
    
    if (data) {
      setMessages(data)
    }
  }

  const handleNewChat = async () => {
    if (!user) return
    
    const { data, error } = await supabase
      .from('chats')
      .insert({
        user_id: user.id,
        title: 'New Conversation',
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating chat:', error)
    } else {
      setCurrentChat(data)
      setMessages([])
      setShowNewChat(false)
      await loadChats(user.id)
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !currentChat || !user) return
    
    setIsSending(true)
    
    // Add user message
    const userMsg = await supabase
      .from('messages')
      .insert({
        chat_id: currentChat.id,
        user_id: user.id,
        role: 'user',
        content: inputValue,
      })
      .select()
      .single()

    if (userMsg.data) {
      setMessages(prev => [...prev, userMsg.data])
    }

    // Generate AI response
    const aiResponse = getMockAIResponse(inputValue)
    
    const aiMsg = await supabase
      .from('messages')
      .insert({
        chat_id: currentChat.id,
        user_id: user.id,
        role: 'assistant',
        content: aiResponse,
      })
      .select()
      .single()

    if (aiMsg.data) {
      setMessages(prev => [...prev, aiMsg.data])
    }

    // Update chat title if first message
    if (messages.length === 0) {
      const title = inputValue.substring(0, 50) + (inputValue.length > 50 ? '...' : '')
      await supabase
        .from('chats')
        .update({ title })
        .eq('id', currentChat.id)
      
      await loadChats(user.id)
    }

    setInputValue('')
    setIsSending(false)
  }

  if (isLoading) {
    return <DashboardLayout><div>Loading...</div></DashboardLayout>
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
              <MessageCircle className="w-8 h-8 text-blue-500" />
              AI Support Chat
            </h1>
            <p className="text-muted-foreground">Talk to our supportive assistant</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Chat History Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Conversations</CardTitle>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleNewChat}
                  >
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {chats.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => {
                      setCurrentChat(chat)
                      loadMessages(chat.id)
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      currentChat?.id === chat.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    }`}
                  >
                    <p className="text-sm font-medium truncate">{chat.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(chat.updated_at).toLocaleDateString()}
                    </p>
                  </button>
                ))}

                {chats.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No conversations yet. Start one!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="flex flex-col h-[600px]">
              {currentChat ? (
                <>
                  {/* Messages */}
                  <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.length === 0 ? (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">
                            Start a conversation. I&apos;m here to support you.
                          </p>
                        </div>
                      </div>
                    ) : (
                      messages.map((message, idx) => (
                        <div
                          key={idx}
                          className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              message.role === 'user'
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-foreground'
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                          </div>
                        </div>
                      ))
                    )}
                    <div ref={messagesEndRef} />
                  </CardContent>

                  {/* Input */}
                  <div className="border-t border-border/40 p-6">
                    <div className="flex gap-2">
                      <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault()
                            handleSendMessage()
                          }
                        }}
                        placeholder="Type your message..."
                        className="flex-1"
                        disabled={isSending}
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={isSending || !inputValue.trim()}
                        size="icon"
                      >
                        <Send className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <CardContent className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">No conversation started yet</p>
                    <Button onClick={handleNewChat}>
                      Start a New Conversation
                    </Button>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
