import { useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import {
  Card, StatusBadge, PageHeader, PrimaryBtn, AccentBtn,
  DataTable, Section, C, ColDef,
} from '../components/shared'

type Plan = {
  id: string
  event: string
  role: string
  required: number
  assigned: number
  gap: number
  status: string
  name?: string
  notes?: string
}

type PlanForm = { name: string; event: string; role: string; required: string; notes: string }

type Volunteer = { id: string; name: string; zone: string; skills: string[] }

const ASSIGNABLE_VOLUNTEERS: Volunteer[] = [
  { id: 'VLN-001', name: 'Arjun Kumar', zone: 'North Zone', skills: ['Marshal', 'Logistics'] },
  { id: 'VLN-002', name: 'Sneha Mehta', zone: 'West Zone', skills: ['Registration'] },
  { id: 'VLN-004', name: 'Priya Desai', zone: 'South Zone', skills: ['Media', 'Registration'] },
  { id: 'VLN-005', name: 'Nikhil Kulkarni', zone: 'North Zone', skills: ['Logistics', 'Transport'] },
  { id: 'VLN-006', name: 'Ananya Singh', zone: 'Central Zone', skills: ['Marshal'] },
]

const INITIAL_PLANS: Plan[] = [
  { id: 'REQ-001', event: 'World Athletics Championship', role: 'Marshal', required: 120, assigned: 98, gap: 22, status: 'In Progress' },
  { id: 'REQ-002', event: 'World Athletics Championship', role: 'Medical', required: 40, assigned: 40, gap: 0, status: 'Filled' },
  { id: 'REQ-003', event: 'World Athletics Championship', role: 'Logistics', required: 80, assigned: 55, gap: 25, status: 'In Progress' },
  { id: 'REQ-004', event: 'Swimming Open', role: 'Registration', required: 30, assigned: 30, gap: 0, status: 'Filled' },
  { id: 'REQ-005', event: 'Swimming Open', role: 'Marshal', required: 50, assigned: 35, gap: 15, status: 'In Progress' },
  { id: 'REQ-006', event: 'Cycling Tour', role: 'Transport', required: 20, assigned: 0, gap: 20, status: 'Pending' },
  { id: 'REQ-007', event: 'Basketball', role: 'Media', required: 15, assigned: 0, gap: 15, status: 'Draft' },
]

export function RequirementPlans() {
  const [plans, setPlans] = useState<Plan[]>(INITIAL_PLANS)
  const [selected, setSelected] = useState<Plan | null>(null)
  const [eventFilter, setEventFilter] = useState('All Events')
  const [search, setSearch] = useState('')
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [newPlan, setNewPlan] = useState<PlanForm>({ name: '', event: '', role: '', required: '', notes: '' })
  const [editPlan, setEditPlan] = useState<(PlanForm & { id: string }) | null>(null)
  const [isAssignOpen, setIsAssignOpen] = useState(false)
  const [assignedVolunteerIds, setAssignedVolunteerIds] = useState<Set<string>>(new Set())

  const eventOptions = Array.from(new Set(INITIAL_PLANS.map((p) => p.event)))
  const events = ['All Events', ...Array.from(new Set(plans.map((p) => p.event)))]

  const filtered = plans.filter((p) => {
    const matchEvent = eventFilter === 'All Events' || p.event === eventFilter
    const q = search.toLowerCase()
    const matchSearch = !q || p.role.toLowerCase().includes(q) || p.event.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
    return matchEvent && matchSearch
  })

  const closeCreatePlan = () => {
    setIsCreateOpen(false)
    setNewPlan({ name: '', event: '', role: '', required: '', notes: '' })
  }

  const createPlan = () => {
    const required = Number(newPlan.required)
    if (!newPlan.event || !newPlan.role || !Number.isInteger(required) || required < 1) return

    const plan: Plan = {
      id: `REQ-${String(plans.length + 1).padStart(3, '0')}`,
      name: newPlan.name.trim(),
      event: newPlan.event,
      role: newPlan.role.trim(),
      required,
      assigned: 0,
      gap: required,
      status: 'Draft',
      notes: newPlan.notes.trim(),
    }
    setPlans((current) => [...current, plan])
    setSelected(plan)
    setEventFilter('All Events')
    closeCreatePlan()
  }

  const isNewPlanValid = Boolean(newPlan.name.trim() && newPlan.event && newPlan.role.trim() && Number(newPlan.required) > 0)

  const openEditPlan = () => {
    if (!selected) return
    setEditPlan({
      id: selected.id,
      name: selected.name ?? `${selected.role} requirement`,
      event: selected.event,
      role: selected.role,
      required: String(selected.required),
      notes: selected.notes ?? '',
    })
  }

  const saveEditedPlan = () => {
    if (!editPlan || !editPlan.name.trim() || !editPlan.event || !editPlan.role.trim()) return
    const required = Number(editPlan.required)
    if (!Number.isInteger(required) || required < 1) return
    setPlans((current) => current.map((plan) => plan.id === editPlan.id
      ? { ...plan, name: editPlan.name.trim(), event: editPlan.event, role: editPlan.role.trim(), required, gap: Math.max(required - plan.assigned, 0), status: plan.assigned >= required ? 'Filled' : plan.assigned > 0 ? 'In Progress' : plan.status, notes: editPlan.notes.trim() }
      : plan))
    setSelected((current) => current?.id === editPlan.id
      ? { ...current, name: editPlan.name.trim(), event: editPlan.event, role: editPlan.role.trim(), required, gap: Math.max(required - current.assigned, 0), status: current.assigned >= required ? 'Filled' : current.assigned > 0 ? 'In Progress' : current.status, notes: editPlan.notes.trim() }
      : current)
    setEditPlan(null)
  }

  const assignVolunteer = (volunteerId: string) => {
    if (!selected || selected.gap <= 0 || assignedVolunteerIds.has(volunteerId)) return
    const updated = { ...selected, assigned: selected.assigned + 1, gap: selected.gap - 1, status: selected.assigned + 1 >= selected.required ? 'Filled' : 'In Progress' }
    setPlans((current) => current.map((plan) => plan.id === selected.id ? updated : plan))
    setSelected(updated)
    setAssignedVolunteerIds((current) => new Set(current).add(volunteerId))
  }

  const breakdown = [
    { shift: 'Morning (6 AM–2 PM)', required: 6, assigned: 4, gap: 2 },
    { shift: 'Afternoon (2 PM–10 PM)', required: 8, assigned: 7, gap: 1 },
    { shift: 'Night (10 PM–6 AM)', required: 8, assigned: 5, gap: 3 },
  ]

  const cols: ColDef[] = [
    { key: 'id', label: 'Plan ID', width: '100px' },
    { key: 'event', label: 'Event' },
    { key: 'role', label: 'Role' },
    {
      key: 'fill', label: 'Fill Progress',
      render: (_, r) => {
        const pct = Math.round(((r.assigned as number) / (r.required as number)) * 100)
        return (
          <div className="flex items-center gap-2" style={{ minWidth: 120 }}>
            <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: C.border }}>
              <div
                className="h-1.5 rounded-full"
                style={{ width: `${pct}%`, backgroundColor: pct === 100 ? '#10B981' : pct > 60 ? C.orange : '#EF4444' }}
              />
            </div>
            <span className="text-xs font-semibold" style={{ color: C.indigo }}>
              {r.assigned as number}/{r.required as number}
            </span>
          </div>
        )
      },
    },
    {
      key: 'gap', label: 'Gap',
      render: (v) => (
        <span className="text-xs font-bold" style={{ color: (v as number) > 0 ? '#EF4444' : '#10B981' }}>
          {(v as number) > 0 ? `−${v}` : '✓ Filled'}
        </span>
      ),
    },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'action', label: 'Action',
      render: (_, r) => (
        <button
          className="text-xs px-2.5 py-1 rounded"
          style={{ backgroundColor: '#EFF6FF', color: C.indigo }}
          onClick={() => setSelected(r as Plan)}
        >
          Detail
        </button>
      ),
    },
  ]

  return (
    <Section>
      <PageHeader
        title="Requirement Plans"
        subtitle="Volunteer slot requirements per event & role"
        actions={<PrimaryBtn small onClick={() => setIsCreateOpen(true)}>+ Create Plan</PrimaryBtn>}
      />

      {/* All Events filter + search only */}
      <div className="flex items-center gap-3 mb-5">
        <select
          value={eventFilter}
          onChange={(e) => setEventFilter(e.target.value)}
          className="text-xs rounded px-3 py-2 border outline-none"
          style={{ borderColor: C.border, color: C.text, backgroundColor: C.white }}
        >
          {events.map((e) => <option key={e}>{e}</option>)}
        </select>
        <div
          className="flex-1 flex items-center gap-2 rounded px-3 py-2"
          style={{ border: `1px solid ${C.border}`, backgroundColor: C.white }}
        >
          <span style={{ color: C.muted }}>🔍</span>
          <input
            type="text"
            placeholder="Search by role, event, or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none w-full text-xs"
            style={{ color: C.textPrimary }}
          />
        </div>
      </div>

      <div className="flex gap-5">
        <Card className="p-5 flex-1">
          <DataTable cols={cols} rows={filtered} onRowClick={(row) => setSelected(row as Plan)} />
        </Card>

        {selected && (
          <Card className="p-5" style={{ width: 340, flexShrink: 0 }}>
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Plan Detail</p>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-700">✕</button>
            </div>
            <div className="p-3 rounded-lg mb-4" style={{ backgroundColor: C.bg }}>
              <p className="text-xs font-bold" style={{ color: C.indigo }}>{selected.event as string}</p>
              {selected.name && <p className="text-xs mt-0.5" style={{ color: C.text }}>Plan: {selected.name}</p>}
              <p className="text-xs mt-0.5" style={{ color: C.muted }}>Role: {selected.role as string}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-xs">Required: <strong>{selected.required as number}</strong></span>
                <span className="text-xs">Assigned: <strong>{selected.assigned as number}</strong></span>
                <span className="text-xs" style={{ color: (selected.gap as number) > 0 ? '#EF4444' : '#10B981' }}>
                  Gap: <strong>{(selected.gap as number) > 0 ? `−${selected.gap}` : '0'}</strong>
                </span>
              </div>
            </div>
            <p className="text-xs font-semibold mb-3" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Shift Breakdown</p>
            <table className="w-full text-xs mb-5">
              <thead>
                <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                  <th className="pb-2 text-left font-semibold" style={{ color: C.muted }}>Shift</th>
                  <th className="pb-2 text-center font-semibold" style={{ color: C.muted }}>Req.</th>
                  <th className="pb-2 text-center font-semibold" style={{ color: C.muted }}>Asgn.</th>
                  <th className="pb-2 text-center font-semibold" style={{ color: C.muted }}>Gap</th>
                </tr>
              </thead>
              <tbody>
                {breakdown.map((b) => (
                  <tr key={b.shift} style={{ borderBottom: `1px solid ${C.bg}` }}>
                    <td className="py-2" style={{ color: C.text }}>{b.shift}</td>
                    <td className="py-2 text-center">{b.required}</td>
                    <td className="py-2 text-center">{b.assigned}</td>
                    <td className="py-2 text-center" style={{ color: b.gap > 0 ? '#EF4444' : '#10B981', fontWeight: 600 }}>
                      {b.gap > 0 ? `−${b.gap}` : '✓'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex gap-2">
              <PrimaryBtn small onClick={openEditPlan}>Edit Plan</PrimaryBtn>
              <AccentBtn small onClick={() => setIsAssignOpen(true)}>Assign Volunteer</AccentBtn>
            </div>
          </Card>
        )}
      </div>

      <Dialog
        open={isCreateOpen}
        onClose={closeCreatePlan}
        fullWidth
        maxWidth="sm"
        aria-labelledby="create-requirement-plan-title"
        slotProps={{ paper: { sx: { borderRadius: 3 } } }}
      >
        <DialogTitle id="create-requirement-plan-title" sx={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, pb: 0.5 }}>
          Create requirement plan
        </DialogTitle>
        <DialogContent sx={{ pt: '18px !important' }}>
          <p className="text-xs mb-5" style={{ color: C.muted }}>
            Set the volunteer requirement for a specific event and role.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              select
              required
              label="Event"
              value={newPlan.event}
              onChange={(e) => setNewPlan((current) => ({ ...current, event: e.target.value }))}
              fullWidth
              size="small"
            >
              {eventOptions.map((event) => <MenuItem key={event} value={event}>{event}</MenuItem>)}
            </TextField>
            <TextField
              required
              label="Plan name"
              placeholder="e.g. Venue operations plan"
              value={newPlan.name}
              onChange={(e) => setNewPlan((current) => ({ ...current, name: e.target.value }))}
              fullWidth
              size="small"
            />
            <TextField
              required
              label="Volunteer role"
              placeholder="e.g. Marshal"
              value={newPlan.role}
              onChange={(e) => setNewPlan((current) => ({ ...current, role: e.target.value }))}
              fullWidth
              size="small"
            />
            <TextField
              required
              label="Volunteers required"
              type="number"
              value={newPlan.required}
              onChange={(e) => setNewPlan((current) => ({ ...current, required: e.target.value }))}
              slotProps={{ htmlInput: { min: 1, step: 1 } }}
              fullWidth
              size="small"
            />
            <div className="rounded-lg px-3 py-2.5" style={{ backgroundColor: C.bg }}>
              <p className="text-xs font-semibold" style={{ color: C.indigo }}>Initial allocation</p>
              <p className="text-xs mt-1" style={{ color: C.muted }}>0 volunteers assigned; status will be Draft.</p>
            </div>
          </div>
          <TextField
            label="Notes (optional)"
            placeholder="Add any role or shift guidance"
            value={newPlan.notes}
            onChange={(e) => setNewPlan((current) => ({ ...current, notes: e.target.value }))}
            fullWidth
            multiline
            minRows={3}
            size="small"
            sx={{ mt: 2.5 }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <button onClick={closeCreatePlan} className="px-3 py-2 text-xs font-semibold" style={{ color: C.indigo }}>Cancel</button>
          <PrimaryBtn onClick={createPlan} disabled={!isNewPlanValid}>Create plan</PrimaryBtn>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(editPlan)} onClose={() => setEditPlan(null)} fullWidth maxWidth="sm" aria-labelledby="edit-requirement-plan-title" slotProps={{ paper: { sx: { borderRadius: 3 } } }}>
        <DialogTitle id="edit-requirement-plan-title" sx={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, pb: 0.5 }}>Edit requirement plan</DialogTitle>
        {editPlan && <DialogContent sx={{ pt: '18px !important' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField select required label="Event" value={editPlan.event} onChange={(e) => setEditPlan((current) => current && { ...current, event: e.target.value })} fullWidth size="small">
              {eventOptions.map((event) => <MenuItem key={event} value={event}>{event}</MenuItem>)}
            </TextField>
            <TextField required label="Plan name" value={editPlan.name} onChange={(e) => setEditPlan((current) => current && { ...current, name: e.target.value })} fullWidth size="small" />
            <TextField required label="Volunteer role" value={editPlan.role} onChange={(e) => setEditPlan((current) => current && { ...current, role: e.target.value })} fullWidth size="small" />
            <TextField required label="Volunteers required" type="number" value={editPlan.required} onChange={(e) => setEditPlan((current) => current && { ...current, required: e.target.value })} slotProps={{ htmlInput: { min: 1, step: 1 } }} fullWidth size="small" />
          </div>
          <TextField label="Notes (optional)" value={editPlan.notes} onChange={(e) => setEditPlan((current) => current && { ...current, notes: e.target.value })} fullWidth multiline minRows={3} size="small" sx={{ mt: 2.5 }} />
        </DialogContent>}
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <button onClick={() => setEditPlan(null)} className="px-3 py-2 text-xs font-semibold" style={{ color: C.indigo }}>Cancel</button>
          <PrimaryBtn onClick={saveEditedPlan} disabled={!editPlan || !editPlan.name.trim() || !editPlan.event || !editPlan.role.trim() || Number(editPlan.required) < 1}>Save changes</PrimaryBtn>
        </DialogActions>
      </Dialog>

      <Dialog open={isAssignOpen} onClose={() => setIsAssignOpen(false)} fullWidth maxWidth="sm" aria-labelledby="assign-volunteer-title" slotProps={{ paper: { sx: { borderRadius: 3 } } }}>
        <DialogTitle id="assign-volunteer-title" sx={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, pb: 0.5 }}>Assign volunteer</DialogTitle>
        {selected && <DialogContent sx={{ pt: '18px !important' }}>
          <div className="rounded-lg p-3 mb-4" style={{ backgroundColor: '#EEF2FF', border: `1px solid ${C.indigo}20` }}>
            <p className="text-xs font-bold" style={{ color: C.indigo }}>{selected.event} · {selected.role}</p>
            <p className="text-xs mt-1" style={{ color: C.text }}>{selected.gap} open slot{selected.gap === 1 ? '' : 's'} remaining</p>
          </div>
          <p className="text-xs font-semibold mb-2" style={{ color: C.indigo }}>Available volunteers</p>
          <div className="space-y-2">
            {ASSIGNABLE_VOLUNTEERS.map((volunteer) => {
              const alreadyAssigned = assignedVolunteerIds.has(volunteer.id)
              const matchingRole = volunteer.skills.includes(selected.role)
              return <div key={volunteer.id} className="flex items-center justify-between rounded-lg p-3" style={{ border: `1px solid ${C.border}`, backgroundColor: C.white }}>
                <div>
                  <p className="text-xs font-semibold" style={{ color: C.indigo }}>{volunteer.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: C.muted }}>{volunteer.zone} · {volunteer.skills.join(', ')}</p>
                </div>
                <PrimaryBtn small onClick={() => assignVolunteer(volunteer.id)} disabled={alreadyAssigned || selected.gap <= 0}>{alreadyAssigned ? 'Assigned' : matchingRole ? '+ Assign' : 'Assign'}</PrimaryBtn>
              </div>
            })}
          </div>
        </DialogContent>}
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <button onClick={() => setIsAssignOpen(false)} className="px-3 py-2 text-xs font-semibold" style={{ color: C.indigo }}>Done</button>
        </DialogActions>
      </Dialog>
    </Section>
  )
}
