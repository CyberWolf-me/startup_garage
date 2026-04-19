import { useState, useRef, useEffect } from 'react'
import { Send, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Spinner } from '@/components/ui/spinner'
import { useAppStore } from '@/lib/store'
import { getAIResponse, getContextForChat } from '@/lib/aiService'

export function ChatInterface() {
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const { chatMessages, isChatLoading, addChatMessage, clearChatMessages, setChatLoading } = useAppStore()

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [chatMessages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isChatLoading) return

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input.trim(),
      timestamp: Date.now(),
    }

    addChatMessage(userMessage)
    setInput('')
    setChatLoading(true)

    try {
      // Get context from current state
      const state = useAppStore.getState()
      const context = getContextForChat(state)

      const response = await getAIResponse(input.trim(), context)

      if (response.error) {
        const errorMessage = {
          id: Date.now().toString(),
          role: 'assistant' as const,
          content: `I couldn't generate a response right now. ${response.error}`,
          timestamp: Date.now(),
        }
        addChatMessage(errorMessage)
      } else {
        const assistantMessage = {
          id: Date.now().toString(),
          role: 'assistant' as const,
          content: response.content,
          timestamp: Date.now(),
        }
        addChatMessage(assistantMessage)
      }
    } catch (error) {
      const errorMessage = {
        id: Date.now().toString(),
        role: 'assistant' as const,
        content: 'Something went wrong. Please try again.',
        timestamp: Date.now(),
      }
      addChatMessage(errorMessage)
    } finally {
      setChatLoading(false)
    }
  }

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Chat History */}
      <ScrollArea className="flex-1 rounded-xl border border-[#E2E8F0] bg-white p-3">
        <div className="space-y-3 pr-4">
          {chatMessages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <p className="text-xs text-[#94A3B8]">
                Ask me anything about your startup journey. I'm here to help.
              </p>
            </div>
          ) : (
            <>
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-xs rounded-lg px-3 py-2 text-xs ${
                      msg.role === 'user'
                        ? 'bg-[#2563EB] text-white'
                        : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
                    <Spinner className="h-3 w-3" />
                    <span className="text-xs text-[#64748B]">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={scrollRef} />
            </>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything..."
          disabled={isChatLoading}
          className="rounded-lg border-[#E2E8F0] text-xs placeholder:text-[#CBD5E1]"
        />
        <Button
          type="submit"
          disabled={isChatLoading || !input.trim()}
          size="icon"
          className="h-9 w-9 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8]"
        >
          <Send className="h-4 w-4" />
        </Button>
        {chatMessages.length > 0 && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => clearChatMessages()}
            disabled={isChatLoading}
            className="h-9 w-9 rounded-lg border-[#E2E8F0]"
          >
            <Trash2 className="h-4 w-4 text-[#94A3B8]" />
          </Button>
        )}
      </form>
    </div>
  )
}
