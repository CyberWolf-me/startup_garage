import { useState } from 'react'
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
import { useAppStore, type InvestorStatus } from '@/lib/store'

export function InvestorAddDialog() {
  const { addInvestor, investorModalOpen, setInvestorModalOpen } = useAppStore()

  const [newInvestor, setNewInvestor] = useState({
    name: '',
    firm: '',
    status: 'Not Contacted' as InvestorStatus,
    notes: '',
  })

  const resetForm = () => {
    setNewInvestor({
      name: '',
      firm: '',
      status: 'Not Contacted',
      notes: '',
    })
  }

  const handleAddInvestor = () => {
    if (!newInvestor.name.trim() || !newInvestor.firm.trim()) {
      toast.error('Name and firm are required')
      return
    }
    addInvestor({
      id: crypto.randomUUID(),
      name: newInvestor.name,
      firm: newInvestor.firm,
      status: newInvestor.status,
      lastContacted: new Date().toISOString().split('T')[0],
      notes: newInvestor.notes,
    })
    resetForm()
    setInvestorModalOpen(false)
    toast.success('Investor added')
  }

  return (
    <Dialog
      open={investorModalOpen}
      onOpenChange={(open) => {
        setInvestorModalOpen(open)
        if (!open) resetForm()
      }}
    >
      <DialogContent className="rounded-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Investor</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              placeholder="Investor name"
              value={newInvestor.name}
              onChange={(e) =>
                setNewInvestor({ ...newInvestor, name: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Firm</Label>
            <Input
              placeholder="VC firm"
              value={newInvestor.firm}
              onChange={(e) =>
                setNewInvestor({ ...newInvestor, firm: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={newInvestor.status}
              onValueChange={(v) =>
                setNewInvestor({
                  ...newInvestor,
                  status: v as InvestorStatus,
                })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Not Contacted">Not Contacted</SelectItem>
                <SelectItem value="Contacted">Contacted</SelectItem>
                <SelectItem value="Meeting Scheduled">
                  Meeting Scheduled
                </SelectItem>
                <SelectItem value="Passed">Passed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Notes</Label>
            <Textarea
              placeholder="Any notes about this investor..."
              value={newInvestor.notes}
              onChange={(e) =>
                setNewInvestor({ ...newInvestor, notes: e.target.value })
              }
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setInvestorModalOpen(false)}
            className="rounded-xl"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAddInvestor}
            className="rounded-xl bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
          >
            Add Investor
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
