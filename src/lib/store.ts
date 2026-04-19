import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type TaskStatus = 'todo' | 'in-progress' | 'done'
export type TaskTag = 'Validation' | 'Product' | 'Growth'
export type InvestorStatus = 'Not Contacted' | 'Contacted' | 'Meeting Scheduled' | 'Passed'
export type ActivePage = 'dashboard' | 'tasks' | 'mentor' | 'investors' | 'progress'
export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: number
}

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  tag: TaskTag
  deadline: string
  whyItMatters: string
}

export interface Investor {
  id: string
  name: string
  firm: string
  status: InvestorStatus
  lastContacted: string
  notes: string
}

export interface MentorFeedback {
  id: string
  mentorName: string
  date: string
  preview: string
  fullText: string
  insights: string[]
  recommendedActions: string[]
}

interface AppState {
  activePage: ActivePage
  tasks: Task[]
  investors: Investor[]
  mentorFeedback: MentorFeedback[]
  selectedFeedbackId: string | null
  selectedTaskId: string | null
  taskModalOpen: boolean
  investorModalOpen: boolean
  pitchDeckProgress: Record<string, boolean>
  startupProgress: number
  nextMilestone: string
  streakDays: number
  chatMessages: ChatMessage[]
  isChatLoading: boolean

  setActivePage: (page: ActivePage) => void
  addTask: (task: Task) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  moveTask: (id: string, newStatus: TaskStatus) => void
  deleteTask: (id: string) => void
  addInvestor: (investor: Investor) => void
  updateInvestor: (id: string, updates: Partial<Investor>) => void
  setSelectedFeedbackId: (id: string | null) => void
  setSelectedTaskId: (id: string | null) => void
  setTaskModalOpen: (open: boolean) => void
  setInvestorModalOpen: (open: boolean) => void
  togglePitchDeckItem: (item: string) => void
  updateStartupProgress: (value: number) => void
  addChatMessage: (message: ChatMessage) => void
  clearChatMessages: () => void
  setChatLoading: (loading: boolean) => void
}

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Define value proposition',
    description: 'Clearly articulate what makes your product unique and why customers should care.',
    status: 'done',
    tag: 'Validation',
    deadline: '2025-04-10',
    whyItMatters: 'Without a clear value prop, you cannot validate demand or pitch investors effectively.',
  },
  {
    id: '2',
    title: 'Interview 5 target users',
    description: 'Conduct structured interviews with potential users to validate core hypotheses.',
    status: 'in-progress',
    tag: 'Validation',
    deadline: '2025-04-20',
    whyItMatters: 'User interviews are the fastest way to validate whether your solution solves a real problem.',
  },
  {
    id: '3',
    title: 'Build landing page MVP',
    description: 'Create a simple landing page to collect sign-ups and gauge interest.',
    status: 'todo',
    tag: 'Product',
    deadline: '2025-04-25',
    whyItMatters: 'A landing page lets you test demand before building the full product.',
  },
  {
    id: '4',
    title: 'Set up analytics tracking',
    description: 'Implement basic analytics to track user behavior and key metrics.',
    status: 'todo',
    tag: 'Growth',
    deadline: '2025-04-22',
    whyItMatters: 'You cannot improve what you do not measure. Analytics is foundational for growth.',
  },
  {
    id: '5',
    title: 'Create competitor analysis',
    description: 'Map out direct and indirect competitors, their features, pricing, and positioning.',
    status: 'todo',
    tag: 'Validation',
    deadline: '2025-04-18',
    whyItMatters: 'Understanding the competitive landscape helps you differentiate and find gaps.',
  },
  {
    id: '6',
    title: 'Design core user flow',
    description: 'Wireframe the primary user journey from sign-up to aha moment.',
    status: 'in-progress',
    tag: 'Product',
    deadline: '2025-04-23',
    whyItMatters: 'A clear user flow ensures the product delivers value quickly and reduces churn.',
  },
  {
    id: '7',
    title: 'Write first email campaign',
    description: 'Draft an email sequence for early sign-ups to drive engagement.',
    status: 'todo',
    tag: 'Growth',
    deadline: '2025-04-28',
    whyItMatters: 'Early engagement is critical. Users who engage in the first week are 3x more likely to stay.',
  },
  {
    id: '8',
    title: 'Define key metrics dashboard',
    description: 'Identify the 3-5 metrics that matter most and create a simple dashboard.',
    status: 'done',
    tag: 'Growth',
    deadline: '2025-04-08',
    whyItMatters: 'Focus prevents distraction. The right metrics keep the team aligned on what matters.',
  },
]

const initialInvestors: Investor[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    firm: 'Sequoia Capital',
    status: 'Contacted',
    lastContacted: '2025-04-15',
    notes: 'Warm intro via Mark. Interested in B2B SaaS. Follow up after user validation milestone.',
  },
  {
    id: '2',
    name: 'James Rodriguez',
    firm: 'a16z',
    status: 'Not Contacted',
    lastContacted: '',
    notes: 'Cold outreach planned. Focus on market size and unique data moat.',
  },
  {
    id: '3',
    name: 'Priya Sharma',
    firm: 'Y Combinator',
    status: 'Meeting Scheduled',
    lastContacted: '2025-04-17',
    notes: 'Demo day on April 25. Prepare 2-minute pitch and traction slide.',
  },
  {
    id: '4',
    name: 'Michael Torres',
    firm: 'Accel Partners',
    status: 'Passed',
    lastContacted: '2025-04-05',
    notes: 'Passed on pre-seed stage. Suggested reconnecting after reaching 1k users.',
  },
  {
    id: '5',
    name: 'Lisa Wang',
    firm: 'First Round Capital',
    status: 'Not Contacted',
    lastContacted: '',
    notes: 'Met at a founder meetup. Mentioned interest in developer tools.',
  },
]

const initialMentorFeedback: MentorFeedback[] = [
  {
    id: '1',
    mentorName: 'Sarah Kim',
    date: '2025-04-16',
    preview: 'Your biggest risk right now is building before validating...',
    fullText: 'Your biggest risk right now is building before validating. I see too many founders fall in love with their solution before confirming the problem exists. My advice: stop coding for a week. Go talk to 10 more users. The insights will change your roadmap — and probably save you months of wasted effort. The ones who validate fast, win fast.',
    insights: [
      'You may be building based on assumptions, not evidence',
      'One week of user conversations can save months of development',
      'Validated founders build faster because they know what to build',
    ],
    recommendedActions: [
      'Pause feature development for 5 days',
      'Schedule 10 user interviews this week',
      'Document key hypothesis to test in each conversation',
    ],
  },
  {
    id: '2',
    mentorName: 'David Park',
    date: '2025-04-14',
    preview: 'Your pitch needs a stronger narrative arc. Start with the problem...',
    fullText: 'Your pitch needs a stronger narrative arc. Start with the problem, make it visceral — feel the pain. Then reveal your solution as the inevitable answer. Right now, you lead with features, but investors buy stories. Rewrite your deck around: why this problem, why now, why you. The market size slide should feel like an opportunity they cannot ignore, not just a number.',
    insights: [
      'Great pitches tell a story, not just list features',
      'Problem-first framing creates urgency and emotional connection',
      'Why now and why you are the two questions VCs ask first',
    ],
    recommendedActions: [
      'Rewrite pitch deck with problem-first narrative',
      'Practice telling your story in 60 seconds without slides',
      'Get feedback from 3 non-technical listeners',
    ],
  },
  {
    id: '3',
    mentorName: 'Elena Rodriguez',
    date: '2025-04-10',
    preview: 'Your growth model is too optimistic. Be more conservative...',
    fullText: 'Your growth model is too optimistic. Be more conservative — investors respect founders who under-promise and over-deliver. Assume your CAC will be 2x what you project and your retention will be 30% lower. If the business still works at those numbers, you have something real. Also, focus on one growth channel first. Spreading across 3 channels before mastering one is a rookie move.',
    insights: [
      'Conservative projections build credibility with investors',
      'Model for 2x CAC and 30% lower retention as a stress test',
      'One mastered channel beats three mediocre ones',
    ],
    recommendedActions: [
      'Revise financial model with conservative assumptions',
      'Pick your strongest growth channel and go deep for 4 weeks',
      'Track CAC and LTV weekly, not monthly',
    ],
  },
  {
    id: '4',
    mentorName: 'Tom Nguyen',
    date: '2025-04-08',
    preview: 'Your team has strong technical chops, but you need business...',
    fullText: 'Your team has strong technical chops, but you need business muscle. Every successful startup I have seen has a founder who can sell. If neither of you is comfortable doing sales calls, that is a red flag. Start selling today — even a manual, concierge version of your product. You will learn more in a week of selling than a month of coding.',
    insights: [
      'Technical excellence does not guarantee market success',
      'Selling early validates pricing, positioning, and demand',
      'Concierge MVPs teach you what users actually pay for',
    ],
    recommendedActions: [
      'Schedule 5 sales calls this week — even for a manual version',
      'Practice your 30-second elevator pitch until it feels natural',
      'Consider adding a business co-founder if sales remains uncomfortable',
    ],
  },
]

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activePage: 'dashboard',
      tasks: initialTasks,
      investors: initialInvestors,
      mentorFeedback: initialMentorFeedback,
      selectedFeedbackId: null,
      selectedTaskId: null,
      taskModalOpen: false,
      investorModalOpen: false,
      pitchDeckProgress: {
        Idea: true,
        Problem: true,
        Solution: false,
        Market: false,
        'Business Model': false,
      },
      startupProgress: 45,
      nextMilestone: '10 active users',
      streakDays: 5,
      chatMessages: [],
      isChatLoading: false,

      setActivePage: (page) => set({ activePage: page }),

      addTask: (task) =>
        set((state) => ({ tasks: [...state.tasks, task] })),

      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),

      moveTask: (id, newStatus) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      addInvestor: (investor) =>
        set((state) => ({ investors: [...state.investors, investor] })),

      updateInvestor: (id, updates) =>
        set((state) => ({
          investors: state.investors.map((i) => (i.id === id ? { ...i, ...updates } : i)),
        })),

      setSelectedFeedbackId: (id) => set({ selectedFeedbackId: id }),
      setSelectedTaskId: (id) => set({ selectedTaskId: id }),
      setTaskModalOpen: (open) => set({ taskModalOpen: open }),
      setInvestorModalOpen: (open) => set({ investorModalOpen: open }),

      togglePitchDeckItem: (item) =>
        set((state) => ({
          pitchDeckProgress: {
            ...state.pitchDeckProgress,
            [item]: !state.pitchDeckProgress[item],
          },
        })),

      updateStartupProgress: (value) => set({ startupProgress: value }),

      addChatMessage: (message) =>
        set((state) => ({ chatMessages: [...state.chatMessages, message] })),

      clearChatMessages: () => set({ chatMessages: [] }),

      setChatLoading: (loading) => set({ isChatLoading: loading }),
    }),
    {
      name: 'startup-garage-storage',
    }
  )
)
