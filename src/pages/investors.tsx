import { useState } from 'react'
import { toast } from 'sonner'
import { Plus, Presentation } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useAppStore, type InvestorStatus } from '@/lib/store'
import { cn } from '@/lib/utils'

const STATUS_COLORS: Record<InvestorStatus, string> = {
  'Not Contacted': 'bg-[#F1F5F9] text-[#64748B]',
  Contacted: 'bg-[#DBEAFE] text-[#1E40AF]',
  'Meeting Scheduled': 'bg-[#D1FAE5] text-[#047857]',
  Passed: 'bg-[#FEE2E2] text-[#991B1B]',
}

export function InvestorsPage() {
  const {
    investors,
    addInvestor,
    updateInvestor,
    pitchDeckProgress,
    togglePitchDeckItem,
    investorModalOpen,
    setInvestorModalOpen,
  } = useAppStore()

  const [newInvestor, setNewInvestor] = useState({
    name: '',
    firm: '',
    status: 'Not Contacted' as InvestorStatus,
    notes: '',
  })

  const pitchItems = Object.entries(pitchDeckProgress)
  const completedCount = pitchItems.filter(([, v]) => v).length
  const totalCount = pitchItems.length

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
    setNewInvestor({
      name: '',
      firm: '',
      status: 'Not Contacted',
      notes: '',
    })
    setInvestorModalOpen(false)
    toast.success('Investor added')
  }

  const handleStatusChange = (id: string, status: InvestorStatus) => {
    updateInvestor(id, { status, lastContacted: new Date().toISOString().split('T')[0] })
    toast.success('Status updated')
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
        Investor Readiness
      </h1>

      {/* Pitch Deck Progress */}
      <Card className="rounded-2xl border-[#E2E8F0] bg-white py-4 shadow-sm">
        <CardContent className="px-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF]">
              <Presentation className="h-5 w-5 text-[#2563EB]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0F172A]">
                Pitch Deck Progress
              </h2>
              <p className="text-xs text-[#94A3B8]">
                {completedCount}/{totalCount} complete
              </p>
            </div>
          </div>

          <div className="mb-3 h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>

          <div className="space-y-2.5">
            {pitchItems.map(([label, checked]) => (
              <label
                key={label}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-[#F8FAFC]"
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => togglePitchDeckItem(label)}
                />
                <span
                  className={cn(
                    'text-sm font-medium',
                    checked ? 'text-[#0F172A]' : 'text-[#94A3B8]'
                  )}
                >
                  {label}
                </span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Investor CRM */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0F172A]">
            Investor Pipeline
          </h2>
          <Button
            onClick={() => setInvestorModalOpen(true)}
            className="gap-1.5 rounded-xl bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]"
          >
            <Plus className="h-4 w-4" />
            Add Investor
          </Button>
        </div>

        <Card className="overflow-hidden rounded-2xl border-[#E2E8F0] bg-white py-0 shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="border-b-[#E2E8F0]">
                <TableHead className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                  Name
                </TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                  Firm
                </TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                  Status
                </TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                  Last Contacted
                </TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                  Notes
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {investors.map((investor) => (
                <TableRow key={investor.id} className="border-b-[#F1F5F9]">
                  <TableCell className="py-3 font-medium text-[#0F172A]">
                    {investor.name}
                  </TableCell>
                  <TableCell className="py-3 text-[#64748B]">
                    {investor.firm}
                  </TableCell>
                  <TableCell className="py-3">
                    <Select
                      value={investor.status}
                      onValueChange={(v) =>
                        handleStatusChange(investor.id, v as InvestorStatus)
                      }
                    >
                      <SelectTrigger
                        className={cn(
                          'h-7 w-auto rounded-md border-0 px-2 py-0 text-xs font-semibold',
                          STATUS_COLORS[investor.status as InvestorStatus]
                        )}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Not Contacted">
                          Not Contacted
                        </SelectItem>
                        <SelectItem value="Contacted">Contacted</SelectItem>
                        <SelectItem value="Meeting Scheduled">
                          Meeting Scheduled
                        </SelectItem>
                        <SelectItem value="Passed">Passed</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="py-3 text-xs text-[#94A3B8]">
                    {investor.lastContacted || '—'}
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate py-3 text-xs text-[#64748B]">
                    {investor.notes || '—'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      {/* Add Investor Modal */}
      <Dialog open={investorModalOpen} onOpenChange={setInvestorModalOpen}>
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
                  <SelectItem value="Not Contacted">
                    Not Contacted
                  </SelectItem>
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
    </div>
  )
}
