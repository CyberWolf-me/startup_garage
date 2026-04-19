import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Task } from '@/lib/store'

const TAG_COLORS: Record<string, string> = {
  Validation: 'bg-[#DBEAFE] text-[#1E40AF]',
  Product: 'bg-[#F3E8FF] text-[#7C3AED]',
  Growth: 'bg-[#D1FAE5] text-[#047857]',
}

interface DraggableTaskCardProps {
  task: Task
  onClick: () => void
}

export function DraggableTaskCard({ task, onClick }: DraggableTaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onClick}
      className={cn(
        'cursor-pointer rounded-xl border border-[#E2E8F0] bg-white p-3.5 shadow-sm transition-shadow hover:shadow-md',
        isDragging && 'z-50 opacity-70 shadow-lg'
      )}
    >
      <div className="mb-2 flex items-center justify-between">
        <Badge
          className={cn(
            'rounded-md px-2 py-0.5 text-[10px] font-semibold border-0',
            TAG_COLORS[task.tag] || 'bg-[#F1F5F9] text-[#64748B]'
          )}
        >
          {task.tag}
        </Badge>
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab rounded p-0.5 text-[#CBD5E1] hover:text-[#94A3B8] active:cursor-grabbing"
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical className="h-4 w-4" />
        </button>
      </div>
      <p className="text-sm font-medium text-[#1E293B]">{task.title}</p>
      {task.deadline && (
        <div className="mt-2 flex items-center gap-1 text-xs text-[#94A3B8]">
          <Calendar className="h-3 w-3" />
          {task.deadline}
        </div>
      )}
    </div>
  )
}
