import type { Investor, MentorFeedback, Task } from '@/lib/store'

export type ActivityKind = 'task' | 'mentor' | 'investor'

export interface ActivityFeedItem {
  id: string
  text: string
  timeLabel: string
  kind: ActivityKind
}

function parseSortKey(dateStr: string): number {
  if (!dateStr?.trim()) return 0
  const t = Date.parse(dateStr)
  return Number.isNaN(t) ? 0 : t
}

function shortDate(iso: string): string {
  if (!iso?.trim()) return '—'
  const t = Date.parse(iso)
  if (Number.isNaN(t)) return iso
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
  }).format(t)
}

export function buildActivityFeed(
  tasks: Task[],
  investors: Investor[],
  mentorFeedback: MentorFeedback[],
  limit = 6
): ActivityFeedItem[] {
  const rows: Array<ActivityFeedItem & { sortMs: number }> = []

  for (const m of mentorFeedback) {
    rows.push({
      sortMs: parseSortKey(m.date),
      id: `mentor-${m.id}`,
      text: `Mentor feedback from ${m.mentorName}`,
      timeLabel: shortDate(m.date),
      kind: 'mentor',
    })
  }

  for (const inv of investors) {
    if (!inv.lastContacted?.trim()) continue
    rows.push({
      sortMs: parseSortKey(inv.lastContacted),
      id: `inv-${inv.id}`,
      text: `Investor update: ${inv.name} (${inv.firm})`,
      timeLabel: shortDate(inv.lastContacted),
      kind: 'investor',
    })
  }

  for (const t of tasks) {
    if (t.status !== 'done') continue
    rows.push({
      sortMs: parseSortKey(t.deadline),
      id: `task-${t.id}`,
      text: `Task completed: ${t.title}`,
      timeLabel: t.deadline ? shortDate(t.deadline) : 'Done',
      kind: 'task',
    })
  }

  rows.sort((a, b) => b.sortMs - a.sortMs || b.id.localeCompare(a.id))

  const seen = new Set<string>()
  const deduped: ActivityFeedItem[] = []
  for (const { sortMs: _, ...rest } of rows) {
    if (seen.has(rest.text)) continue
    seen.add(rest.text)
    deduped.push(rest)
    if (deduped.length >= limit) break
  }

  return deduped.length > 0
    ? deduped
    : [
        {
          id: 'placeholder',
          text: 'Complete tasks and log investor touches to see activity here.',
          timeLabel: 'Tip',
          kind: 'task',
        },
      ]
}
