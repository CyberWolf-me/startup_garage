import type { ActivePage, Investor, Task } from '@/lib/store'

export interface CopilotWorkspaceSnapshot {
  workspaceName: string
  stageLabel: string
  activePage: ActivePage
  tasks: Task[]
  investors: Investor[]
  nextMilestone: string
  startupProgress: number
  streakDays: number
  mentorNoteCount: number
}

function normalize(q: string) {
  return q.trim().toLowerCase().replace(/[!?.]+$/g, '')
}

function isGreeting(q: string): boolean {
  const t = normalize(q)
  if (t.length === 0) return false
  if (/^(hi|hello|hey|howdy|hola|yo|greetings)\b/.test(t)) return true
  if (/^good (morning|afternoon|evening)\b/.test(t)) return true
  if (t === 'hi' || t === 'hello' || t === 'hey') return true
  return false
}

function isThanks(q: string): boolean {
  return /\b(thanks|thank you|tysm|ty)\b/.test(normalize(q))
}

function isGoodbye(q: string): boolean {
  return /\b(bye|goodbye|see you|cya|later)\b/.test(normalize(q))
}

function wantsStatus(q: string): boolean {
  const t = normalize(q)
  if (/\b(what'?s my status|whats my status|what is my status|my status)\b/.test(t))
    return true
  if (/\b(where am i|how am i doing|how are we doing)\b/.test(t)) return true
  if (/\b(current (state|situation)|my situation|my progress)\b/.test(t)) return true
  if (/\b(my station|my standing|workspace status|status update)\b/.test(t)) return true
  if (/\b(snapshot|overview|recap|catch me up|summarize)\b/.test(t)) return true
  if (/\bwhat'?s my (progress|situation)\b/.test(t)) return true
  if (t === 'status' || t === 'progress' || t === 'overview') return true
  return false
}

const PAGE_LABEL: Record<ActivePage, string> = {
  dashboard: 'Home',
  tasks: 'Tasks',
  mentor: 'Mentor',
  investors: 'Investors',
  progress: 'Progress',
}

function formatStatus(s: CopilotWorkspaceSnapshot): string {
  const open = s.tasks.filter((t) => t.status !== 'done').length
  const doing = s.tasks.filter((t) => t.status === 'in-progress').length
  const done = s.tasks.filter((t) => t.status === 'done').length
  const activeInv = s.investors.filter(
    (i) => i.status !== 'Passed' && i.status !== 'Not Contacted'
  ).length

  return [
    `Here's where things stand in ${s.workspaceName} (${s.stageLabel}).`,
    '',
    `Screen you're on: ${PAGE_LABEL[s.activePage]}`,
    `Startup progress: ${s.startupProgress}% — next milestone: "${s.nextMilestone}"`,
    `Tasks: ${open} open, ${doing} in progress, ${done} done`,
    `Investors: ${s.investors.length} in pipeline (${activeInv} with momentum beyond "not contacted")`,
    `Mentor notes on file: ${s.mentorNoteCount}`,
    `Streak: ${s.streakDays} day${s.streakDays === 1 ? '' : 's'}`,
  ].join('\n')
}

export function getCopilotReply(
  rawQuery: string,
  snapshot: CopilotWorkspaceSnapshot
): string {
  const q = normalize(rawQuery)
  if (!q) {
    return 'Type a message — try “hello” or “what’s my status?”'
  }

  if (isThanks(rawQuery)) {
    return 'You got it. Ping me anytime for a quick status check.'
  }
  if (isGoodbye(rawQuery)) {
    return 'Later — go ship something small today.'
  }
  if (isGreeting(rawQuery)) {
    return `Hi! You're in ${snapshot.workspaceName} (${snapshot.stageLabel}). Ask “what’s my status?” for a live snapshot.`
  }
  if (wantsStatus(rawQuery)) {
    return formatStatus(snapshot)
  }

  return [
    'I keep answers simple here: say hi, thanks, or goodbye — or ask for your status (where you are in the workspace).',
    '',
    'Example: “What’s my status?”',
  ].join('\n')
}
