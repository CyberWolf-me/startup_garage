import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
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
import { useAppStore, type TaskStatus, type TaskTag } from '@/lib/store'

export function TaskModals() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    taskModalOpen,
    setTaskModalOpen,
    selectedTaskId,
    setSelectedTaskId,
  } = useAppStore()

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

  useEffect(() => {
    if (!selectedTaskId) return
    const task = tasks.find((t) => t.id === selectedTaskId)
    if (task) {
      setEditForm({
        title: task.title,
        description: task.description,
        status: task.status,
        tag: task.tag,
        deadline: task.deadline,
        whyItMatters: task.whyItMatters,
      })
    }
  }, [selectedTaskId, tasks])

  const resetNewTaskForm = useCallback(() => {
    setNewTask({
      title: '',
      description: '',
      tag: 'Validation',
      deadline: '',
      whyItMatters: '',
    })
  }, [])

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
    resetNewTaskForm()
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

  return (
    <>
      <Dialog
        open={taskModalOpen}
        onOpenChange={(open) => {
          setTaskModalOpen(open)
          if (!open) resetNewTaskForm()
        }}
      >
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
    </>
  )
}
