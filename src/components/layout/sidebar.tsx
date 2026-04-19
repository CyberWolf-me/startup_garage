import { useState } from 'react'
import {
  Home,
  CheckSquare,
  GraduationCap,
  DollarSign,
  TrendingUp,
  Settings,
  Warehouse,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { useAppStore, type ActivePage } from '@/lib/store'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

const navItems: { page: ActivePage; label: string; icon: React.ElementType }[] = [
  { page: 'dashboard', label: 'Home', icon: Home },
  { page: 'tasks', label: 'Tasks', icon: CheckSquare },
  { page: 'mentor', label: 'Mentor', icon: GraduationCap },
  { page: 'investors', label: 'Investors', icon: DollarSign },
  { page: 'progress', label: 'Progress', icon: TrendingUp },
]

const PERSIST_KEY = 'startup-garage-storage'

export function Sidebar() {
  const { activePage, setActivePage } = useAppStore()
  const [settingsOpen, setSettingsOpen] = useState(false)

  const handleResetDemo = () => {
    localStorage.removeItem(PERSIST_KEY)
    toast.success('Reloading with fresh demo data…')
    window.setTimeout(() => window.location.reload(), 400)
  }

  return (
    <>
      <aside className="flex h-screen w-64 flex-col border-r border-[#E2E8F0] bg-white">
        <div className="flex items-center gap-3 px-6 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]">
            <Warehouse className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#0F172A]">
            Startup Garage
          </span>
        </div>

        <nav className="flex-1 px-3 pt-2" aria-label="Main">
          <ul className="space-y-1">
            {navItems.map(({ page, label, icon: Icon }) => {
              const isActive = activePage === page
              return (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => setActivePage(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                      isActive
                        ? 'bg-[#2563EB] text-white shadow-sm shadow-[#2563EB]/20'
                        : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden />
                    {label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-[#E2E8F0] px-3 py-4">
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <Settings className="h-[18px] w-[18px]" aria-hidden />
            Settings
          </button>
          <div className="mt-3 flex items-center gap-3 px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
              A
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">Alex</p>
              <p className="text-xs text-[#94A3B8]">Founder</p>
            </div>
          </div>
        </div>
      </aside>

      <Sheet open={settingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent className="border-[#E2E8F0] sm:max-w-sm">
          <SheetHeader>
            <SheetTitle>Settings</SheetTitle>
            <SheetDescription>
              Workspace preferences and local data. Everything runs in your
              browser until you connect a backend.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 text-sm text-[#64748B]">
            <p className="mb-4">
              Use reset when you want the built-in demo tasks, investors, and
              mentor notes back to their defaults.
            </p>
          </div>
          <SheetFooter className="flex-col gap-2 sm:flex-col">
            <Button
              variant="outline"
              className="w-full rounded-xl"
              onClick={() => setSettingsOpen(false)}
            >
              Close
            </Button>
            <Button
              variant="destructive"
              className="w-full rounded-xl"
              onClick={handleResetDemo}
            >
              Reset demo data
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}
