import { Flame, CheckCircle2, Zap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { useAppStore } from '@/lib/store'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const weeklyData = [
  { day: 'Mon', tasks: 3 },
  { day: 'Tue', tasks: 5 },
  { day: 'Wed', tasks: 2 },
  { day: 'Thu', tasks: 7 },
  { day: 'Fri', tasks: 6 },
]

export function ProgressPage() {
  const { streakDays, tasks } = useAppStore()

  const doneTasks = tasks.filter((t) => t.status === 'done').length

  const metricCards = [
    {
      label: 'Tasks Completed',
      value: doneTasks.toString(),
      icon: CheckCircle2,
      color: '#10B981',
      bgColor: '#D1FAE5',
    },
    {
      label: 'Weekly Output',
      value: `${weeklyData.reduce((acc, d) => acc + d.tasks, 0)} tasks`,
      icon: Zap,
      color: '#2563EB',
      bgColor: '#DBEAFE',
    },
    {
      label: 'Startup Streak',
      value: `${streakDays} days`,
      icon: Flame,
      color: '#F59E0B',
      bgColor: '#FEF3C7',
    },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
        Progress
      </h1>

      {/* Charts Section */}
      <Card className="rounded-2xl border-[#E2E8F0] bg-white py-4 shadow-sm">
        <CardContent className="px-6">
          <h2 className="mb-4 text-sm font-bold text-[#0F172A]">
            Weekly Output
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barCategoryGap="20%">
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#94A3B8' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#94A3B8' }}
                  allowDecimals={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="tasks"
                  fill="#2563EB"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-4">
        {metricCards.map(({ label, value, icon: Icon, color, bgColor }) => (
          <Card
            key={label}
            className="rounded-2xl border-[#E2E8F0] bg-white py-4 shadow-sm"
          >
            <CardContent className="flex items-center gap-4 px-5">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: bgColor }}
              >
                <Icon className="h-5 w-5" style={{ color }} />
              </div>
              <div>
                <p className="text-xl font-bold text-[#0F172A]">{value}</p>
                <p className="text-xs text-[#94A3B8]">{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Insight Card */}
      <div className="rounded-2xl bg-[#2563EB] p-6 text-white shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold">Momentum Insight</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#BFDBFE]">
              You&apos;ve been consistent for {streakDays} days. Keep momentum — founders who
              maintain a 7-day streak are 3x more likely to hit their next milestone.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
