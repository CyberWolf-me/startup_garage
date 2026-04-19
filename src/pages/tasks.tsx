import { useState, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useAppStore, type TaskStatus, type TaskTag, type Task } from '@/lib/store'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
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

export function TasksPage() {
  const {
    tasks,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
    taskModalOpen,
    setTaskModalOpen,
    selectedTaskId,
    setSelectedTaskId,
  } = useAppStore()

  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null)
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    tag: 'Validation' as TaskTag,
    deadline: '',
    whyItMatters: '',
  })

  const editingTask = selectedTaskId
    ? tasks.find((t) => t.id === selectedTaskId)
    : null

  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    status: 'todo' as TaskStatus,
    tag: 'Validation' as TaskTag,
    deadline: '',
    whyItMatters: '',
  })

  const handleEditOpen = useCallback(
    (task: Task) => {
      setSelectedTaskId(task.id)
      setEditForm({
        title: task.title,
        description: task.description,
        status: task.status,
        tag: task.tag,
        deadline: task.deadline,
        whyItMatters: task.whyItMatters,
      })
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

    // Find which column the item was dropped over
    const overTask = tasks.find((t) => t.id === over.id)
    if (overTask && overTask.status !== activeTask.status) {
      moveTask(activeTask.id, overTask.status)
      return
    }

    // Check if dropped on a column directly (droppable id = status)
    const columnIds = COLUMNS.map((c) => c.id)
    if (columnIds.includes(over.id as TaskStatus)) {
      moveTask(activeTask.id, over.id as TaskStatus)
    }
  }

  const handleAddTask = () => {
    if (!newTask.title.trim()) {
      toast.error('Task title is required')
      return
    }
    addTask({
      id: crypto.randomUUID(),
      title: newTask.title,
      description: newTask.description,
      status: 'todo',
      tag: newTask.tag,
      deadline: newTask.deadline,
      whyItMatters: newTask.whyItMatters,
    })
    setNewTask({
      title: '',
      description: '',
      tag: 'Validation',
      deadline: '',
      whyItMatters: '',
    })
    setTaskModalOpen(false)
    toast.success('Task added')
  }

  const handleSaveEdit = () => {
    if (!selectedTaskId) return
    if (!editForm.title.trim()) {
      toast.error('Task title is required')
      return
    }
    updateTask(selectedTaskId, {
      title: editForm.title,
      description: editForm.description,
      status: editForm.status,
      tag: editForm.tag,
      deadline: editForm.deadline,
      whyItMatters: editForm.whyItMatters,
    })
    setSelectedTaskId(null)
    toast.success('Task updated')
  }

  const handleMarkComplete = () => {
    if (!selectedTaskId) return
    updateTask(selectedTaskId, { status: 'done' })
    setSelectedTaskId(null)
    toast.success('Task marked as done')
  }

  const handleDelete = () => {
    if (!selectedTaskId) return
    deleteTask(selectedTaskId)
    setSelectedTaskId(null)
    toast.success('Task deleted')
  }

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null

  return (
    <div className="mx-auto max-w-5xl">
      {/* Header */}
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

      {/* Kanban Board */}
      <DndContext
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-3 gap-5">
          {COLUMNS.map((column) => {
            const columnTasks = tasks.filter((t) => t.status === column.id)
            return (
              <div
                key={column.id}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <div className="mb-4 flex items-center gap-2">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: column.color }}
                  />
                  <h2 className="text-sm font-bold text-[#0F172A]">
                    {column.label}
                  </h2>
                  <span className="ml-auto text-xs font-medium text-[#94A3B8]">
                    {columnTasks.length}
                  </span>
                </div>

                <SortableContext
                  items={columnTasks.map((t) => t.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-2.5 min-h-[100px]">
                    {columnTasks.map((task) => (
                      <DraggableTaskCard
                        key={task.id}
                        task={task}
                        onClick={() => handleEditOpen(task)}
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
          })}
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

      {/* Add Task Modal */}
      <Dialog open={taskModalOpen} onOpenChange={setTaskModalOpen}>
        <DialogContent className="rounded-2xl sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>New Task</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                placeholder="What needs to be done?"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask({ ...newTask, title: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the task..."
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({ ...newTask, description: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tag</Label>
                <Select
                  value={newTask.tag}
                  onValueChange={(v) =>
                    setNewTask({ ...newTask, tag: v as TaskTag })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Validation">Validation</SelectItem>
                    <SelectItem value="Product">Product</SelectItem>
                    <SelectItem value="Growth">Growth</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Deadline</Label>
                <Input
                  type="date"
                  value={newTask.deadline}
                  onChange={(e) =>
                    setNewTask({ ...newTask, deadline: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Why this matters</Label>
              <Textarea
                placeholder="Explain the impact of completing this task..."
                value={newTask.whyItMatters}
                onChange={(e) =>
                  setNewTask({ ...newTask, whyItMatters: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setTaskModalOpen(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddTask}
              className="rounded-xl bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
            >
              Add Task
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Task Modal */}
      <Dialog
        open={!!selectedTaskId}
        onOpenChange={(open) => {
          if (!open) setSelectedTaskId(null)
        }}
      >
        <DialogContent className="rounded-2xl sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
          </DialogHeader>
          {editingTask && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm({ ...editForm, title: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({ ...editForm, description: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select
                    value={editForm.status}
                    onValueChange={(v) =>
                      setEditForm({ ...editForm, status: v as TaskStatus })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tag</Label>
                  <Select
                    value={editForm.tag}
                    onValueChange={(v) =>
                      setEditForm({ ...editForm, tag: v as TaskTag })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Validation">Validation</SelectItem>
                      <SelectItem value="Product">Product</SelectItem>
                      <SelectItem value="Growth">Growth</SelectItem>
                  </SelectContent>
                </Select>
              </div>
                <div className="space-y-2">
                  <Label>Deadline</Label>
                  <Input
                    type="date"
                    value={editForm.deadline}
                    onChange={(e) =>
                      setEditForm({ ...editForm, deadline: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Why this matters</Label>
                <Textarea
                  value={editForm.whyItMatters}
                  onChange={(e) =>
                    setEditForm({ ...editForm, whyItMatters: e.target.value })
                  }
                />
              </div>
            </div>
          )}
          <DialogFooter className="flex-col gap-2 sm:flex-row">
            <Button
              variant="destructive"
              onClick={handleDelete}
              className="rounded-xl"
            >
              Delete
            </Button>
            <div className="flex-1" />
            {editingTask?.status !== 'done' && (
              <Button
                variant="outline"
                onClick={handleMarkComplete}
                className="rounded-xl border-[#10B981] text-[#10B981] hover:bg-[#D1FAE5] hover:text-[#047857]"
              >
                Mark Complete
              </Button>
            )}
            <Button
              onClick={handleSaveEdit}
              className="rounded-xl bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
