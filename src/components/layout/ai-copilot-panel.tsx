import { useMemo } from 'react'
import {
  Sparkles,
  Plus,
  MessageCircle,
  BarChart3,
  AlertTriangle,
  ChevronDown,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { useAppStore } from '@/lib/store'
import { CopilotChat } from '@/components/layout/copilot-chat'
import { cn } from '@/lib/utils'

export function AICopilotPanel() {
  const {
    setTaskModalOpen,
    setActivePage,
    activePage,
    tasks,
    streakDays,
    mentorFeedback,
    investors,
    nextMilestone,
    startupProgress,
    workspaceName,
    stageLabel,
  } = useAppStore()

  const stats = useMemo(() => {
    const done = tasks.filter((t) => t.status === 'done').length
    const validationDone = tasks.filter(
      (t) => t.tag === 'Validation' && t.status === 'done'
    ).length
    const interviewGoal = 5
    return {
      tasksCompleted: done,
      userInterviewsLabel: `${Math.min(validationDone, interviewGoal)}/${interviewGoal}`,
      streakDays,
    }
  }, [tasks, streakDays])

  const snapshot = useMemo(
    () => ({
      workspaceName,
      stageLabel,
      activePage,
      tasks,
      investors,
      nextMilestone,
      startupProgress,
      streakDays,
      mentorNoteCount: mentorFeedback.length,
    }),
    [
      workspaceName,
      stageLabel,
      activePage,
      tasks,
      investors,
      nextMilestone,
      startupProgress,
      streakDays,
      mentorFeedback.length,
    ]
  )

  const handleTalkToUsers = () => {
    setActivePage('tasks')
    toast.message('User validation', {
      description:
        'Pick a Validation task or add one for interviews. Ship learning, not just features.',
    })
  }

  return (
    <aside className="flex min-h-0 w-[min(100%,20rem)] shrink-0 flex-col border-l border-[#E2E8F0] bg-white shadow-[inset_1px_0_0_#F1F5F9] sm:w-80">
      <div className="flex shrink-0 items-center gap-2 border-b border-[#E2E8F0] px-4 py-3">
        <Sparkles className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden />
        <h2 className="min-w-0 truncate text-sm font-bold text-[#0F172A]">
          Copilot
        </h2>
        <span className="ml-auto shrink-0 rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
          Quick replies
        </span>
      </div>

      <Collapsible defaultOpen={false} className="group shrink-0 border-b border-[#E2E8F0]">
        <CollapsibleTrigger
          className={cn(
            'flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-xs font-semibold text-[#64748B]',
            'hover:bg-[#F8FAFC] group-data-[state=open]:bg-[#F8FAFC]'
          )}
        >
          <span>Briefing & shortcuts</span>
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent className="max-h-[36vh] overflow-y-auto border-t border-[#F1F5F9] px-4 pb-3">
          <div className="space-y-3 pt-3">
            <div className="rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] p-3">
              <div className="mb-1 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                  Today&apos;s focus
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#1E3A5F]">
                Talk to 5 users today to validate your core hypothesis.
              </p>
            </div>

            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3">
              <div className="mb-1 flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-[#D97706]" aria-hidden />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#92400E]">
                  Risk alert
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#78350F]">
                Update KPIs before your next investor touchpoint.
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                Shortcuts
              </p>
              <div className="flex flex-col gap-1.5">
                <Button
                  onClick={() => setTaskModalOpen(true)}
                  size="sm"
                  className="h-8 w-full justify-start gap-2 rounded-xl bg-[#2563EB] text-xs text-white hover:bg-[#1D4ED8]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden />
                  Add task
                </Button>
                <Button
                  onClick={handleTalkToUsers}
                  size="sm"
                  variant="outline"
                  className="h-8 w-full justify-start gap-2 rounded-xl border-[#E2E8F0] text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                  Talk to users
                </Button>
                <Button
                  onClick={() => setActivePage('progress')}
                  size="sm"
                  variant="outline"
                  className="h-8 w-full justify-start gap-2 rounded-xl border-[#E2E8F0] text-xs"
                >
                  <BarChart3 className="h-3.5 w-3.5" aria-hidden />
                  Progress
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                This week
              </p>
              <div className="space-y-1.5 text-[#64748B]">
                <div className="flex justify-between">
                  <span>Tasks done</span>
                  <span className="font-semibold text-[#0F172A]">
                    {stats.tasksCompleted}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Validation</span>
                  <span className="font-semibold text-[#2563EB]">
                    {stats.userInterviewsLabel}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Streak</span>
                  <span className="font-semibold text-[#0F172A]">
                    {stats.streakDays}d
                  </span>
                </div>
              </div>
            </div>

            {mentorFeedback.length > 0 && (
              <p className="text-center text-[10px] text-[#94A3B8]">
                {mentorFeedback.length} mentor notes
              </p>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>

      <CopilotChat snapshot={snapshot} />
    </aside>
  )
}
