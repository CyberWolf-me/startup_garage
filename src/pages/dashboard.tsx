import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Pencil,
  CheckCircle2,
  Circle,
  Zap,
  Users,
  DollarSign,
  TrendingUp,
  Flame,
  Clock,
  GraduationCap,
  ListTodo,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { buildActivityFeed, type ActivityKind } from '@/lib/activity-feed'
import { toast } from 'sonner'

function activityIcon(kind: ActivityKind | 'tip') {
  switch (kind) {
    case 'task':
      return { Icon: CheckCircle2, iconColor: 'text-[#10B981]' }
    case 'mentor':
      return { Icon: GraduationCap, iconColor: 'text-[#2563EB]' }
    case 'investor':
      return { Icon: ArrowUpRight, iconColor: 'text-[#8B5CF6]' }
    default:
      return { Icon: Circle, iconColor: 'text-[#94A3B8]' }
  }
}

export function DashboardPage() {
  const {
    startupProgress,
    nextMilestone,
    streakDays,
    tasks,
    investors,
    mentorFeedback,
    setActivePage,
    workspaceName,
    stageLabel,
    setWorkspaceName,
    setStageLabel,
    setSelectedFeedbackId,
  } = useAppStore()

  const [brandingOpen, setBrandingOpen] = useState(false)
  const [draftName, setDraftName] = useState(workspaceName)
  const [draftStage, setDraftStage] = useState(stageLabel)

  const openBranding = () => {
    setDraftName(workspaceName)
    setDraftStage(stageLabel)
    setBrandingOpen(true)
  }

  const saveBranding = () => {
    setWorkspaceName(draftName.trim() || 'Startup Garage')
    setStageLabel(draftStage.trim() || 'MVP Stage')
    toast.success('Workspace updated')
    setBrandingOpen(false)
  }

  const priorityTasks = tasks.filter((t) => t.status !== 'done').slice(0, 3)

  const latestMentor = useMemo(() => {
    const sorted = [...mentorFeedback].sort(
      (a, b) => Date.parse(b.date) - Date.parse(a.date)
    )
    return sorted[0]
  }, [mentorFeedback])

  const activityItems = useMemo(
    () => buildActivityFeed(tasks, investors, mentorFeedback, 6),
    [tasks, investors, mentorFeedback]
  )

  const kpiCards = useMemo(() => {
    const open = tasks.filter((t) => t.status !== 'done').length
    const done = tasks.filter((t) => t.status === 'done').length
    const inProgress = tasks.filter((t) => t.status === 'in-progress').length
    const activeInvestors = investors.filter(
      (i) => i.status !== 'Passed' && i.status !== 'Not Contacted'
    ).length
    return [
      {
        label: 'Open tasks',
        value: String(open),
        trend: `${done} completed overall`,
        up: open <= 5,
        icon: ListTodo,
        color: '#2563EB',
      },
      {
        label: 'In progress',
        value: String(inProgress),
        trend: 'Across your board',
        up: inProgress > 0,
        icon: Users,
        color: '#10B981',
      },
      {
        label: 'Active investors',
        value: String(activeInvestors),
        trend: `${investors.length} in pipeline`,
        up: activeInvestors > 0,
        icon: DollarSign,
        color: '#8B5CF6',
      },
      {
        label: 'Momentum',
        value: `${Math.min(100, done * 12)}%`,
        trend: done >= 3 ? 'Strong execution' : 'Keep shipping',
        up: done >= 2,
        icon: TrendingUp,
        color: '#F59E0B',
      },
    ]
  }, [tasks, investors])

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
          {workspaceName}
        </h1>
        <Badge className="rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1D4ED8]">
          {stageLabel}
        </Badge>
        <button
          type="button"
          onClick={openBranding}
          className="ml-1 rounded-md p-1 text-[#94A3B8] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          aria-label="Edit workspace name and stage"
        >
          <Pencil className="h-4 w-4" />
        </button>
      </div>

      <Dialog open={brandingOpen} onOpenChange={setBrandingOpen}>
        <DialogContent className="rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Workspace</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ws-name">Name</Label>
              <Input
                id="ws-name"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Startup Garage"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ws-stage">Stage label</Label>
              <Input
                id="ws-stage"
                value={draftStage}
                onChange={(e) => setDraftStage(e.target.value)}
                placeholder="MVP Stage"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBrandingOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={saveBranding}
              className="bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="relative overflow-hidden rounded-2xl border border-[#DBEAFE] bg-white p-6 shadow-sm">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#93C5FD]" />

        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-[#2563EB]" />
          <h2 className="text-lg font-bold text-[#0F172A]">Today&apos;s Focus</h2>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-[#475569]">
          You are stuck at user validation. Talk to 5 users today — it will
          unlock your next milestone faster than any feature work.
        </p>

        <div className="mb-5 space-y-2.5">
          {priorityTasks.map((task) => (
            <div key={task.id} className="flex items-start gap-2.5">
              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#CBD5E1]" />
              <div>
                <p className="text-sm font-medium text-[#1E293B]">{task.title}</p>
                <p className="text-xs text-[#94A3B8]">{task.tag}</p>
              </div>
            </div>
          ))}
          {latestMentor && (
            <button
              type="button"
              onClick={() => {
                setSelectedFeedbackId(latestMentor.id)
                setActivePage('mentor')
              }}
              className="flex w-full items-start gap-2.5 rounded-lg text-left transition-colors hover:bg-[#F8FAFC]"
            >
              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <p className="text-sm font-medium text-[#2563EB]">
                Review mentor feedback from{' '}
                {latestMentor.mentorName.split(' ')[0] ?? latestMentor.mentorName}
              </p>
            </button>
          )}
        </div>

        <Button
          onClick={() => setActivePage('tasks')}
          className="rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8]"
        >
          Start Working
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {kpiCards.map(({ label, value, trend, up, icon: Icon, color }) => (
          <Card
            key={label}
            className="rounded-2xl border-[#E2E8F0] bg-white py-4 shadow-sm"
          >
            <CardContent className="px-5">
              <div className="mb-3 flex items-center justify-between">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ backgroundColor: color + '15' }}
                >
                  <Icon className="h-4.5 w-4.5" style={{ color }} />
                </div>
                {up && (
                  <ArrowUpRight className="h-4 w-4 text-[#10B981]" />
                )}
              </div>
              <p className="text-2xl font-bold text-[#0F172A]">{value}</p>
              <p className="mt-1 text-xs text-[#94A3B8]">{label}</p>
              <p
                className={cn(
                  'mt-0.5 text-xs font-medium',
                  up ? 'text-[#10B981]' : 'text-[#94A3B8]'
                )}
              >
                {trend}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-2xl border-[#E2E8F0] bg-white py-4 shadow-sm">
        <CardContent className="px-5">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">
                Startup Progress — {startupProgress}%
              </h3>
              <p className="mt-0.5 text-xs text-[#94A3B8]">
                Next milestone: {nextMilestone}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B]">
              <Flame className="h-4 w-4" />
              {streakDays} day streak
            </div>
          </div>
          <Progress
            value={startupProgress}
            className="h-2.5 rounded-full bg-[#E2E8F0] [&>[data-slot=progress-indicator]]:rounded-full [&>[data-slot=progress-indicator]]:bg-[#2563EB]"
          />
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-[#E2E8F0] bg-white py-4 shadow-sm">
        <CardContent className="px-5">
          <h3 className="mb-4 text-sm font-bold text-[#0F172A]">Recent Activity</h3>
          <div className="space-y-3">
            {activityItems.map((item) => {
              const kind =
                item.id === 'placeholder' ? 'tip' : (item.kind as ActivityKind)
              const { Icon, iconColor } = activityIcon(kind)
              return (
                <div key={item.id} className="flex items-center gap-3">
                  <Icon className={cn('h-4 w-4 shrink-0', iconColor)} />
                  <span className="flex-1 text-sm text-[#334155]">{item.text}</span>
                  <span className="flex items-center gap-1 text-xs text-[#94A3B8]">
                    <Clock className="h-3 w-3" />
                    {item.timeLabel}
                  </span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
