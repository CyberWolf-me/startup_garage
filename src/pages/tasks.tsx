import { useState, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  useDroppable,
  type DragStartEvent,
  type DragEndEvent,
  type UniqueIdentifier,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { Plus, GripVertical, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAppStore, type TaskStatus, type TaskTag, type Task } from '@/lib/store'
import { cn } from '@/lib/utils'
import { DraggableTaskCard } from '@/components/layout/draggable-task-card'

const COLUMNS: { id: TaskStatus; label: string; color: string }[] = [
  { id: 'todo', label: 'To Do', color: '#64748B' },
  { id: 'in-progress', label: 'In Progress', color: '#2563EB' },
  { id: 'done', label: 'Done', color: '#10B981' },
]

const TAG_COLORS: Record<TaskTag, string> = {
  Validation: 'bg-[#DBEAFE] text-[#1E40AF]',
  Product: 'bg-[#F3E8FF] text-[#7C3AED]',
  Growth: 'bg-[#D1FAE5] text-[#047857]',
}

function KanbanColumn({
  column,
  tasks,
  onEditTask,
}: {
  column: (typeof COLUMNS)[number]
  tasks: Task[]
  onEditTask: (task: Task) => void
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  const columnTasks = tasks.filter((t) => t.status === column.id)

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors',
        isOver && 'border-[#2563EB]/60 bg-[#EFF6FF] ring-2 ring-[#2563EB]/15'
      )}
    >
      <div className="mb-4 flex items-center gap-2">
        <div
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: column.color }}
        />
        <h2 className="text-sm font-bold text-[#0F172A]">{column.label}</h2>
        <span className="ml-auto text-xs font-medium text-[#94A3B8]">
          {columnTasks.length}
        </span>
      </div>

      <SortableContext
        items={columnTasks.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="min-h-[100px] space-y-2.5">
          {columnTasks.map((task) => (
            <DraggableTaskCard
              key={task.id}
              task={task}
              onClick={() => onEditTask(task)}
            />
          ))}
          {columnTasks.length === 0 && (
            <div className="flex h-20 items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] text-xs text-[#94A3B8]">
              Drop tasks here
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  )
}

export function TasksPage() {
  const { tasks, moveTask, setTaskModalOpen, setSelectedTaskId } = useAppStore()

  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null)

  const handleEditOpen = useCallback(
    (task: Task) => {
      setSelectedTaskId(task.id)
    },
    [setSelectedTaskId]
  )

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)

    if (!over) return

    const activeTask = tasks.find((t) => t.id === active.id)
    if (!activeTask) return

    const overTask = tasks.find((t) => t.id === over.id)
    if (overTask && overTask.status !== activeTask.status) {
      moveTask(activeTask.id, overTask.status)
      return
    }

    const columnIds = COLUMNS.map((c) => c.id)
    if (columnIds.includes(over.id as TaskStatus)) {
      moveTask(activeTask.id, over.id as TaskStatus)
    }
  }

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
          Tasks
        </h1>
        <Button
          onClick={() => setTaskModalOpen(true)}
          className="gap-1.5 rounded-xl bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" />
          New Task
        </Button>
      </div>

      <DndContext
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-3 gap-5">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              tasks={tasks}
              onEditTask={handleEditOpen}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className="w-72 rounded-xl border border-[#E2E8F0] bg-white p-3.5 shadow-lg">
              <div className="mb-2 flex items-center justify-between">
                <Badge
                  className={cn(
                    'rounded-md px-2 py-0.5 text-[10px] font-semibold border-0',
                    TAG_COLORS[activeTask.tag]
                  )}
                >
                  {activeTask.tag}
                </Badge>
                <GripVertical className="h-4 w-4 text-[#CBD5E1]" />
              </div>
              <p className="text-sm font-medium text-[#1E293B]">
                {activeTask.title}
              </p>
              {activeTask.deadline && (
                <div className="mt-2 flex items-center gap-1 text-xs text-[#94A3B8]">
                  <Calendar className="h-3 w-3" />
                  {activeTask.deadline}
                </div>
              )}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
