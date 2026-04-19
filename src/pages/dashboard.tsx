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
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const kpiCards = [
  {
    label: 'Users',
    value: '47',
    trend: '+8 this week',
    up: true,
    icon: Users,
    color: '#2563EB',
  },
  {
    label: 'Revenue',
    value: '$1,200',
    trend: '+$300 this week',
    up: true,
    icon: DollarSign,
    color: '#10B981',
  },
  {
    label: 'Growth',
    value: '12%',
    trend: '+2.3% this week',
    up: true,
    icon: TrendingUp,
    color: '#8B5CF6',
  },
  {
    label: 'Burn Rate',
    value: '$3,400/mo',
    trend: 'Stable',
    up: false,
    icon: Flame,
    color: '#F59E0B',
  },
]

const activityFeed = [
  {
    text: 'Task completed: Define value proposition',
    time: '2h ago',
    icon: CheckCircle2,
    iconColor: 'text-[#10B981]',
  },
  {
    text: 'Mentor feedback added by Sarah',
    time: '5h ago',
    icon: Circle,
    iconColor: 'text-[#2563EB]',
  },
  {
    text: 'Investor contacted: Sequoia Capital',
    time: '1d ago',
    icon: ArrowUpRight,
    iconColor: 'text-[#8B5CF6]',
  },
]

export function DashboardPage() {
  const { startupProgress, nextMilestone, streakDays, tasks, setActivePage } = useAppStore()

  const priorityTasks = tasks.filter((t) => t.status !== 'done').slice(0, 3)

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header Row */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
          Startup Garage
        </h1>
        <Badge className="rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1D4ED8]">
          MVP Stage
        </Badge>
        <button className="ml-1 rounded-md p-1 text-[#94A3B8] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]">
          <Pencil className="h-4 w-4" />
        </button>
      </div>

      {/* Founder Copilot Card */}
      <div className="relative overflow-hidden rounded-2xl border border-[#DBEAFE] bg-white p-6 shadow-sm">
        {/* Gradient border accent */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#93C5FD]" />

        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-[#2563EB]" />
          <h2 className="text-lg font-bold text-[#0F172A]">Today&apos;s Focus</h2>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-[#475569]">
          You are stuck at user validation. Talk to 5 users today — it will unlock your next milestone faster than any feature work.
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
          <div className="flex items-start gap-2.5">
            <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
            <p className="text-sm font-medium text-[#2563EB]">
              Review mentor feedback from Sarah
            </p>
          </div>
        </div>

        <Button
          onClick={() => setActivePage('tasks')}
          className="rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8]"
        >
          Start Working
        </Button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-4 gap-4">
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
              <p className={cn('mt-0.5 text-xs font-medium', up ? 'text-[#10B981]' : 'text-[#94A3B8]')}>
                {trend}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Progress Section */}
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
          <Progress value={startupProgress} className="h-2.5 rounded-full bg-[#E2E8F0] [&>[data-slot=progress-indicator]]:rounded-full [&>[data-slot=progress-indicator]]:bg-[#2563EB]" />
        </CardContent>
      </Card>

      {/* Activity Feed */}
      <Card className="rounded-2xl border-[#E2E8F0] bg-white py-4 shadow-sm">
        <CardContent className="px-5">
          <h3 className="mb-4 text-sm font-bold text-[#0F172A]">Recent Activity</h3>
          <div className="space-y-3">
            {activityFeed.map((item, i) => {
              const ItemIcon = item.icon
              return (
                <div key={i} className="flex items-center gap-3">
                  <ItemIcon className={cn('h-4 w-4 shrink-0', item.iconColor)} />
                  <span className="flex-1 text-sm text-[#334155]">{item.text}</span>
                  <span className="flex items-center gap-1 text-xs text-[#94A3B8]">
                    <Clock className="h-3 w-3" />
                    {item.time}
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
