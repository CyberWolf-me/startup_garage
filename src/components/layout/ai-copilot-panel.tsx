import { useState } from 'react'
import { Sparkles, Plus, MessageCircle, BarChart3, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'
import { ChatInterface } from '@/components/layout/chat-interface'

export function AICopilotPanel() {
  const [activeTab, setActiveTab] = useState<'insights' | 'chat'>('insights')
  const { setTaskModalOpen, setActivePage } = useAppStore()

  return (
    <aside className="flex h-screen w-80 flex-col border-l border-[#E2E8F0] bg-white">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[#E2E8F0] px-5 py-4">
        <Sparkles className="h-4 w-4 text-[#2563EB]" />
        <h2 className="text-sm font-bold text-[#0F172A]">AI Copilot</h2>
        <span className="ml-auto inline-flex items-center rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-semibold text-[#2563EB]">
          AI ✨
        </span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E2E8F0]">
        <button
          onClick={() => setActiveTab('insights')}
          className={`flex-1 px-4 py-3 text-xs font-semibold transition-colors ${
            activeTab === 'insights'
              ? 'border-b-2 border-[#2563EB] text-[#2563EB]'
              : 'text-[#94A3B8] hover:text-[#64748B]'
          }`}
        >
          Insights
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 px-4 py-3 text-xs font-semibold transition-colors ${
            activeTab === 'chat'
              ? 'border-b-2 border-[#2563EB] text-[#2563EB]'
              : 'text-[#94A3B8] hover:text-[#64748B]'
          }`}
        >
          Chat
        </button>
      </div>

      {/* Content */}
      {activeTab === 'insights' ? (
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Today's Focus */}
          <div className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2563EB]">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Today&apos;s Focus
              </span>
            </div>
            <p className="text-sm leading-relaxed font-medium text-[#1E3A5F]">
              Talk to 5 users today to validate your core hypothesis. You haven&apos;t moved on user validation in 3 days.
            </p>
          </div>

          {/* Risks */}
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
            <div className="mb-2 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#D97706]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#92400E]">
                Risk Alert
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#78350F]">
              You haven&apos;t updated KPIs in 7 days. Investors will ask for metrics at your next meeting.
            </p>
          </div>

          {/* Suggested Actions */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              Suggested Actions
            </p>

            <Button
              onClick={() => setTaskModalOpen(true)}
              className="w-full justify-start gap-2 rounded-xl bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]"
            >
              <Plus className="h-4 w-4" />
              Add Task
            </Button>

            <Button
              onClick={() => {}}
              variant="outline"
              className="w-full justify-start gap-2 rounded-xl border-[#E2E8F0] text-[#334155] hover:bg-[#F8FAFC] hover:text-[#2563EB]"
            >
              <MessageCircle className="h-4 w-4" />
              Talk to Users
            </Button>

            <Button
              onClick={() => setActivePage('progress')}
              variant="outline"
              className="w-full justify-start gap-2 rounded-xl border-[#E2E8F0] text-[#334155] hover:bg-[#F8FAFC] hover:text-[#2563EB]"
            >
              <BarChart3 className="h-4 w-4" />
              Update Metrics
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              This Week
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#64748B]">Tasks completed</span>
                <span className="text-sm font-bold text-[#0F172A]">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#64748B]">User interviews</span>
                <span className="text-sm font-bold text-[#2563EB]">3/5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#64748B]">Streak</span>
                <span className="text-sm font-bold text-[#0F172A]">5 days</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 p-5">
          <ChatInterface />
        </div>
      )}
    </aside>
  )
}
