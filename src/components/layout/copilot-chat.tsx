import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Send, Bot, User, MessagesSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { getCopilotReply, type CopilotWorkspaceSnapshot } from '@/lib/copilot-reply'

type Role = 'user' | 'assistant'

interface ChatMessage {
  id: string
  role: Role
  content: string
}

function newId() {
  return crypto.randomUUID()
}

const WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Say hello, or ask “what’s my status?” for a snapshot of your workspace (tasks, investors, milestone, streak).',
}

interface CopilotChatProps {
  snapshot: CopilotWorkspaceSnapshot
}

export function CopilotChat({ snapshot }: CopilotChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME])
  const [draft, setDraft] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    const text = draft.trim()
    if (!text) return
    setDraft('')
    const answer = getCopilotReply(text, snapshot)
    setMessages((m) => [
      ...m,
      { id: newId(), role: 'user', content: text },
      { id: newId(), role: 'assistant', content: answer },
    ])
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center gap-2 border-b border-[#E2E8F0] bg-[#FAFBFC] px-4 py-2.5">
        <MessagesSquare className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden />
        <span className="text-xs font-semibold text-[#0F172A]">Chat</span>
        <span className="ml-auto text-[10px] font-medium text-[#94A3B8]">
          Local · no backend
        </span>
      </div>

      <div
        ref={listRef}
        className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-3"
      >
        <div className="mx-auto flex w-full max-w-full flex-col gap-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'flex w-full gap-2',
                msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
              )}
            >
              <div
                className={cn(
                  'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl',
                  msg.role === 'user'
                    ? 'bg-[#E2E8F0] text-[#475569]'
                    : 'bg-[#EFF6FF] text-[#2563EB]'
                )}
              >
                {msg.role === 'user' ? (
                  <User className="h-4 w-4" aria-hidden />
                ) : (
                  <Bot className="h-4 w-4" aria-hidden />
                )}
              </div>
              <div
                className={cn(
                  'min-w-0 max-w-[calc(100%-2.75rem)] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm',
                  msg.role === 'user'
                    ? 'bg-[#2563EB] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#334155]'
                )}
              >
                <p className="whitespace-pre-wrap break-words">{msg.content}</p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} className="h-px shrink-0" aria-hidden />
        </div>
      </div>

      <div className="shrink-0 border-t border-[#E2E8F0] bg-white p-3">
        <div className="flex items-end gap-2">
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Hello… or “what’s my status?”"
            rows={2}
            className="min-h-[3.25rem] flex-1 resize-none rounded-xl border-[#E2E8F0] text-sm shadow-none focus-visible:ring-[#2563EB]/30"
            aria-label="Message to copilot"
          />
          <Button
            type="button"
            size="icon"
            onClick={send}
            disabled={!draft.trim()}
            className="h-11 w-11 shrink-0 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8]"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
