import { Sidebar } from '@/components/layout/sidebar'
import { AICopilotPanel } from '@/components/layout/ai-copilot-panel'
import { TaskModals } from '@/components/layout/task-modals'
import { InvestorAddDialog } from '@/components/layout/investor-add-dialog'
import { useAppStore } from '@/lib/store'
import { DashboardPage } from '@/pages/dashboard'
import { TasksPage } from '@/pages/tasks'
import { MentorFeedbackPage } from '@/pages/mentor-feedback'
import { InvestorsPage } from '@/pages/investors'
import { ProgressPage } from '@/pages/progress'

export function AppLayout() {
  const activePage = useAppStore((s) => s.activePage)

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />
      case 'tasks':
        return <TasksPage />
      case 'mentor':
        return <MentorFeedbackPage />
      case 'investors':
        return <InvestorsPage />
      case 'progress':
        return <ProgressPage />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="flex h-screen min-h-0 overflow-hidden bg-[#F8FAFC]">
      <Sidebar />
      <main className="min-w-0 flex-1 overflow-y-auto p-6 sm:p-8">
        {renderPage()}
      </main>
      <AICopilotPanel />
      <TaskModals />
      <InvestorAddDialog />
    </div>
  )
}
