import {
  Home,
  CheckSquare,
  GraduationCap,
  DollarSign,
  TrendingUp,
  Settings,
  Warehouse,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore, type ActivePage } from '@/lib/store'

const navItems: { page: ActivePage; label: string; icon: React.ElementType }[] = [
  { page: 'dashboard', label: 'Home', icon: Home },
  { page: 'tasks', label: 'Tasks', icon: CheckSquare },
  { page: 'mentor', label: 'Mentor', icon: GraduationCap },
  { page: 'investors', label: 'Investors', icon: DollarSign },
  { page: 'progress', label: 'Progress', icon: TrendingUp },
]

export function Sidebar() {
  const { activePage, setActivePage } = useAppStore()

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-[#E2E8F0] bg-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]">
          <Warehouse className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight text-[#0F172A]">
          Startup Garage
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 pt-2">
        <ul className="space-y-1">
          {navItems.map(({ page, label, icon: Icon }) => {
            const isActive = activePage === page
            return (
              <li key={page}>
                <button
                  onClick={() => setActivePage(page)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm shadow-[#2563EB]/20'
                      : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom */}
      <div className="border-t border-[#E2E8F0] px-3 py-4">
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]">
          <Settings className="h-[18px] w-[18px]" />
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
  )
}
