import { toast } from 'sonner'
import { ArrowRight, Lightbulb, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function MentorFeedbackPage() {
  const {
    mentorFeedback,
    selectedFeedbackId,
    setSelectedFeedbackId,
    addTask,
  } = useAppStore()

  const selectedFeedback = mentorFeedback.find(
    (f) => f.id === selectedFeedbackId
  )
  const activeId = selectedFeedbackId || mentorFeedback[0]?.id
  const activeFeedback =
    selectedFeedback || (selectedFeedbackId === null ? mentorFeedback[0] : null)

  const handleConvertToTasks = () => {
    if (!activeFeedback) return
    activeFeedback.recommendedActions.forEach((action) => {
      addTask({
        id: crypto.randomUUID(),
        title: action,
        description: `From ${activeFeedback.mentorName}'s feedback: ${activeFeedback.preview}`,
        status: 'todo',
        tag: 'Validation',
        deadline: '',
        whyItMatters: `Recommended by mentor ${activeFeedback.mentorName}`,
      })
    })
    toast.success(`${activeFeedback.recommendedActions.length} tasks created from feedback`)
  }

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-[#0F172A]">
        Mentor Feedback
      </h1>

      <div className="flex gap-6" style={{ minHeight: 'calc(100vh - 180px)' }}>
        {/* Left Panel — List */}
        <div className="w-1/3 space-y-2">
          {mentorFeedback.map((feedback) => {
            const isActive = feedback.id === activeId
            return (
              <button
                key={feedback.id}
                onClick={() => setSelectedFeedbackId(feedback.id)}
                className={cn(
                  'w-full rounded-xl border p-4 text-left transition-all',
                  isActive
                    ? 'border-[#2563EB] bg-[#EFF6FF] shadow-sm'
                    : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:shadow-sm'
                )}
              >
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-sm font-bold text-[#0F172A]">
                    {feedback.mentorName}
                  </p>
                  <ChevronRight
                    className={cn(
                      'h-4 w-4 transition-colors',
                      isActive ? 'text-[#2563EB]' : 'text-[#CBD5E1]'
                    )}
                  />
                </div>
                <p className="mb-1 text-xs text-[#94A3B8]">{feedback.date}</p>
                <p className="line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                  {feedback.preview}
                </p>
              </button>
            )
          })}
        </div>

        {/* Right Panel — Detail */}
        <div className="w-2/3">
          {activeFeedback ? (
            <div className="space-y-6">
              {/* Header */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#0F172A]">
                      {activeFeedback.mentorName}
                    </h2>
                    <p className="text-xs text-[#94A3B8]">
                      {activeFeedback.date}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  {activeFeedback.fullText}
                </p>
              </div>

              {/* Key Insights */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-sm font-bold text-[#0F172A]">
                  Key Insights
                </h3>
                <div className="space-y-3">
                  {activeFeedback.insights.map((insight, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] p-3.5"
                    >
                      <p className="text-sm leading-relaxed text-[#1E3A5F]">
                        {insight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-sm font-bold text-[#0F172A]">
                  Recommended Actions
                </h3>
                <div className="space-y-2.5">
                  {activeFeedback.recommendedActions.map((action, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-lg p-2"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#2563EB] text-xs font-bold text-white">
                        {i + 1}
                      </div>
                      <p className="text-sm text-[#334155]">{action}</p>
                    </div>
                  ))}
                </div>

                <Separator className="my-5" />

                <Button
                  onClick={handleConvertToTasks}
                  className="gap-2 rounded-xl bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]"
                >
                  Convert to Tasks
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white">
              <p className="text-sm text-[#94A3B8]">
                Select feedback to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
