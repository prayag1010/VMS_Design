import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'
import {
  Card, StatusBadge, PageHeader, PrimaryBtn, AccentBtn, GhostBtn,
  FilterBar, KpiCard, DataTable, Section, C, ColDef,
} from '../components/shared'

// ─── All Events Roster ─────────────────────────────────────────────────────────
const ROSTER_EVENTS: Record<string, unknown>[] = [
  { id: 'EVT-001', event: 'World Athletics Championship', shifts: 12, volunteers: 420, coverage: '88%', status: 'In Progress' },
  { id: 'EVT-002', event: 'National Swimming Open', shifts: 6, volunteers: 180, coverage: '95%', status: 'Filled' },
  { id: 'EVT-003', event: 'Regional Cycling Tour', shifts: 4, volunteers: 95, coverage: '79%', status: 'In Progress' },
  { id: 'EVT-004', event: 'Youth Basketball League', shifts: 8, volunteers: 0, coverage: '0%', status: 'Draft' },
  { id: 'EVT-005', event: 'State Kabaddi Tournament', shifts: 3, volunteers: 60, coverage: '83%', status: 'In Progress' },
]

// Requirements grouped with volunteers per event (for the detail panel)
const EVENT_ROSTER_DETAIL: Record<string, {
  requirements: { role: string; shift: string; filled: number; total: number; volunteers: string[] }[]
}> = {
  'EVT-001': {
    requirements: [
      { role: 'Marshal', shift: 'Morning', filled: 60, total: 80, volunteers: ['Arjun Kumar', 'Nikhil Kulkarni', 'Ananya Singh', 'Rahul Verma'] },
      { role: 'Medical', shift: 'Full Day', filled: 40, total: 40, volunteers: ['Priya Desai', 'Kavita Iyer', 'Deepak Nair'] },
      { role: 'Logistics', shift: 'Afternoon', filled: 55, total: 80, volunteers: ['Sneha Mehta', 'Arjun Kumar'] },
      { role: 'Registration', shift: 'Morning', filled: 25, total: 40, volunteers: ['Priya Desai'] },
    ],
  },
  'EVT-002': {
    requirements: [
      { role: 'Marshal', shift: 'Morning', filled: 45, total: 60, volunteers: ['Arjun Kumar', 'Rahul Verma'] },
      { role: 'Registration', shift: 'Full Day', filled: 30, total: 30, volunteers: ['Sneha Mehta', 'Priya Desai', 'Kavita Iyer'] },
    ],
  },
  'EVT-003': {
    requirements: [
      { role: 'Transport', shift: 'Morning', filled: 20, total: 50, volunteers: ['Nikhil Kulkarni', 'Deepak Nair'] },
    ],
  },
  'EVT-004': { requirements: [] },
  'EVT-005': {
    requirements: [
      { role: 'Marshal', shift: 'Full Day', filled: 50, total: 60, volunteers: ['Ananya Singh', 'Arjun Kumar'] },
    ],
  },
}

// ─── Roster Detail Panel ───────────────────────────────────────────────────────
function RosterDetailPanel({ event, onClose }: { event: Record<string, unknown>; onClose: () => void }) {
  const detail = EVENT_ROSTER_DETAIL[event.id as string]
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div
        className="relative z-10 flex flex-col bg-white h-full overflow-y-auto"
        style={{ width: 460, boxShadow: '-4px 0 24px rgba(0,0,0,0.12)' }}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b" style={{ backgroundColor: C.indigo }}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white text-sm font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{event.event as string}</p>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.6)' }}>{event.id as string} · Roster Overview</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={event.status as string} />
              <button onClick={onClose} className="text-white opacity-60 hover:opacity-100 text-lg">✕</button>
            </div>
          </div>
          {/* Quick stats */}
          <div className="flex gap-5 mt-3">
            {[
              { label: 'Shifts', value: event.shifts },
              { label: 'Volunteers', value: event.volunteers },
              { label: 'Coverage', value: event.coverage },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</p>
                <p className="text-sm font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{value as string}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 p-5 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color: C.muted }}>Requirements & Volunteers</p>

          {detail?.requirements.length === 0 && (
            <p className="text-xs text-center py-8" style={{ color: C.muted }}>No requirements configured for this event.</p>
          )}

          {detail?.requirements.map((req) => {
            const pct = Math.round((req.filled / req.total) * 100)
            return (
              <div key={req.role + req.shift} className="rounded-lg p-4" style={{ border: `1px solid ${C.border}` }}>
                {/* Requirement header */}
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{req.role}</p>
                    <p className="text-xs" style={{ color: C.muted }}>Shift: {req.shift}</p>
                  </div>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: pct === 100 ? '#D1FAE5' : '#FFF7ED',
                      color: pct === 100 ? '#065F46' : '#92400E',
                    }}
                  >
                    {req.filled}/{req.total}
                  </span>
                </div>
                {/* Progress bar */}
                <div className="h-1.5 rounded-full mb-3" style={{ backgroundColor: C.border }}>
                  <div
                    className="h-1.5 rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: pct === 100 ? '#10B981' : pct > 60 ? C.orange : '#EF4444' }}
                  />
                </div>
                {/* Volunteer chips */}
                <div className="flex flex-wrap gap-1.5">
                  {req.volunteers.map((v) => (
                    <span
                      key={v}
                      className="text-xs px-2 py-1 rounded-full font-semibold"
                      style={{ backgroundColor: '#EEF2FF', color: C.indigo }}
                    >
                      {v}
                    </span>
                  ))}
                  {req.filled > req.volunteers.length && (
                    <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: C.bg, color: C.muted }}>
                      +{req.filled - req.volunteers.length} more
                    </span>
                  )}
                  {req.filled < req.total && (
                    <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: '#FFF7ED', color: '#92400E' }}>
                      {req.total - req.filled} slots open
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t flex gap-2" style={{ borderColor: C.border }}>
          <PrimaryBtn>✎ Edit / Manage Roster</PrimaryBtn>
          <GhostBtn onClick={onClose}>Close</GhostBtn>
        </div>
      </div>
    </div>
  )
}

export function AllEventsRoster() {
  const [batches, setBatches] = useState(() => BATCHES)
  const [creating, setCreating] = useState(false)
  const [createdBatch, setCreatedBatch] = useState<RosterBatch | null>(null)
  const [activeBatch, setActiveBatch] = useState<RosterBatch | null>(null)
  const updateBatch = (updated: RosterBatch) => {
    setBatches((current) => current.map((batch) => batch.id === updated.id ? updated : batch))
    setActiveBatch(updated)
  }

  if (activeBatch) return <BatchWorkspace batch={activeBatch} onBack={() => setActiveBatch(null)} onUpdate={updateBatch} />

  const cols: ColDef[] = [
    { key: 'id', label: 'Batch ID', width: '90px' },
    { key: 'event', label: 'Event' },
    { key: 'plan', label: 'Requirement Plan' },
    { key: 'shift', label: 'Shift' },
    { key: 'schedule', label: 'Schedule', render: (_, r) => <div className="text-xs"><p style={{ color: C.text }}>{r.date as string}</p><p style={{ color: C.muted }}>{r.startTime as string}–{r.endTime as string}</p></div> },
    { key: 'volunteers', label: 'Rostered' },
    { key: 'shifts', label: 'Attendance', render: (v) => Number(v) ? `${v as number} session${Number(v) === 1 ? '' : 's'}` : 'Not created' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: (_, r) => (
        <button
          className="text-xs px-2.5 py-1 rounded font-semibold"
          style={{ backgroundColor: '#EFF6FF', color: C.indigo }}
          onClick={() => setActiveBatch(r as RosterBatch)}
        >
          Open batch
        </button>
      ),
    },
  ]

  return (
    <Section>
      <PageHeader
        title="All Events Roster"
        subtitle="Shift roster batches across all events"
        actions={<AccentBtn small onClick={() => setCreating(true)}>+ Create Batch</AccentBtn>}
      />
      {createdBatch && (
        <div className="mb-4 flex items-center justify-between rounded-lg px-4 py-3 text-xs" style={{ backgroundColor: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0' }}>
          <span><strong>{createdBatch.name}</strong> was created for the {createdBatch.shift} shift on {createdBatch.date}, {createdBatch.startTime}–{createdBatch.endTime}.</span>
          <button onClick={() => setCreatedBatch(null)} aria-label="Dismiss batch created message" className="font-bold">×</button>
        </div>
      )}
      <FilterBar filters={['All Status', 'Date Range']} />
      <Card className="p-5">
        <DataTable cols={cols} rows={batches} />
      </Card>

      {creating && <CreateBatchModal onClose={() => setCreating(false)} onCreate={(batch) => { setBatches((current) => [batch, ...current]); setCreatedBatch(batch); setCreating(false) }} />}
    </Section>
  )
}

// ─── Roster Dashboard ─────────────────────────────────────────────────────────
const coverageData = [
  { shift: 'Mon AM', filled: 42, required: 50 },
  { shift: 'Mon PM', filled: 48, required: 50 },
  { shift: 'Tue AM', filled: 35, required: 45 },
  { shift: 'Tue PM', filled: 45, required: 45 },
  { shift: 'Wed AM', filled: 50, required: 55 },
  { shift: 'Wed PM', filled: 38, required: 50 },
  { shift: 'Thu AM', filled: 52, required: 55 },
]

export function RosterDashboard() {
  return (
    <Section>
      <PageHeader title="Roster Dashboard" subtitle="Coverage overview and quick actions" />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard label="Total Shifts" value="33" />
        <KpiCard label="Fully Covered" value="18" color="#10B981" sub="54.5% of shifts" />
        <KpiCard label="Under-staffed" value="11" color={C.orange} sub="Needs attention" />
        <KpiCard label="Unscheduled" value="4" color="#EF4444" sub="No volunteers" />
      </div>
      <Card className="p-5 mb-5">
        <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Shift Coverage (World Athletics)</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={coverageData} barSize={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="shift" tick={{ fontSize: 10, fill: C.muted }} />
            <YAxis tick={{ fontSize: 10, fill: C.muted }} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
            <Bar dataKey="required" fill={`${C.indigo}20`} name="Required" radius={[2, 2, 0, 0]} />
            <Bar dataKey="filled" fill={C.orange} name="Filled" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <div className="flex gap-3">
        <AccentBtn>Auto-Fill Gaps</AccentBtn>
        <PrimaryBtn>Generate Roster PDF</PrimaryBtn>
        <GhostBtn>Notify Volunteers</GhostBtn>
      </div>
    </Section>
  )
}

// ─── Roster Batches ────────────────────────────────────────────────────────────
type RosterBatch = Record<string, unknown> & {
  id: string; event: string; plan: string; name: string; shift?: string; date?: string; reportingTime?: string; startTime?: string; endTime?: string; shifts: number; volunteers: number; created: string; status: string
}

const BATCHES: RosterBatch[] = [
  { id: 'BAT-001', event: 'World Athletics Championship', plan: 'Opening Ceremony Plan', name: 'Opening Ceremony Batch', shift: 'Morning', date: '2026-08-15', reportingTime: '07:30', startTime: '08:00', endTime: '14:00', shifts: 4, volunteers: 80, created: '5 Jul 2026', status: 'Published' },
  { id: 'BAT-002', event: 'World Athletics Championship', plan: 'Field Events Plan', name: 'Day 1 Field Events', shift: 'Afternoon', date: '2026-08-15', reportingTime: '13:30', startTime: '14:00', endTime: '20:00', shifts: 6, volunteers: 120, created: '6 Jul 2026', status: 'Draft' },
  { id: 'BAT-003', event: 'National Swimming Open', plan: 'Poolside Marshal Plan', name: 'Poolside Marshal Batch', shift: 'Morning', date: '2026-09-05', reportingTime: '07:00', startTime: '07:30', endTime: '13:30', shifts: 3, volunteers: 45, created: '8 Jul 2026', status: 'Published' },
  { id: 'BAT-004', event: 'Regional Cycling Tour', plan: 'Route Marshal Plan', name: 'Route Marshal Batch', shift: 'Full Day', date: '2026-09-12', reportingTime: '05:30', startTime: '06:00', endTime: '18:00', shifts: 2, volunteers: 30, created: '10 Jul 2026', status: 'In Progress' },
]

const PLAN_OPTIONS: Record<string, string[]> = {
  'World Athletics Championship': ['Opening Ceremony Plan', 'Field Events Plan', 'Medical & Support Plan'],
  'National Swimming Open': ['Poolside Marshal Plan', 'Registration Desk Plan'],
  'Regional Cycling Tour': ['Route Marshal Plan'],
}

function CreateBatchModal({ onClose, onCreate }: { onClose: () => void; onCreate: (batch: RosterBatch) => void }) {
  const [event, setEvent] = useState('')
  const [plan, setPlan] = useState('')
  const [shift, setShift] = useState('')
  const [date, setDate] = useState('')
  const [reportingTime, setReportingTime] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [name, setName] = useState('')
  const canCreate = Boolean(event && plan && shift && date && reportingTime && startTime && endTime && name.trim())
  const inputStyle = { border: `1px solid ${C.border}`, color: C.text }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button aria-label="Close create batch dialog" className="absolute inset-0 bg-black/30" onClick={onClose} />
      <Card className="relative z-10 w-full max-w-lg p-6 shadow-xl">
        <div className="flex items-start justify-between mb-5">
          <div><h3 className="text-lg font-bold" style={{ color: C.indigo }}>Create shift roster batch</h3><p className="text-xs mt-1" style={{ color: C.muted }}>Create a scheduling container for an event, requirement plan, and shift.</p></div>
          <button onClick={onClose} className="text-lg" style={{ color: C.muted }}>×</button>
        </div>
        <div className="space-y-4">
          <label className="block text-xs font-semibold" style={{ color: C.text }}>Event
            <select value={event} onChange={(e) => { setEvent(e.target.value); setPlan('') }} className="mt-1.5 w-full rounded px-3 py-2.5 bg-white" style={inputStyle}>
              <option value="">Select event</option>{Object.keys(PLAN_OPTIONS).map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className="block text-xs font-semibold" style={{ color: C.text }}>Requirement plan
            <select value={plan} disabled={!event} onChange={(e) => setPlan(e.target.value)} className="mt-1.5 w-full rounded px-3 py-2.5 bg-white disabled:opacity-60" style={inputStyle}>
              <option value="">{event ? 'Select requirement plan' : 'Select event first'}</option>{(PLAN_OPTIONS[event] ?? []).map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className="block text-xs font-semibold" style={{ color: C.text }}>Shift
            <select value={shift} onChange={(e) => setShift(e.target.value)} className="mt-1.5 w-full rounded px-3 py-2.5 bg-white" style={inputStyle}>
              <option value="">Select shift</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Full Day</option>
            </select>
          </label>
          <label className="block text-xs font-semibold" style={{ color: C.text }}>Shift date
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5 w-full rounded px-3 py-2.5 outline-none" style={inputStyle} />
          </label>
          <div className="grid grid-cols-3 gap-3">
            <label className="block text-xs font-semibold" style={{ color: C.text }}>Reporting time
              <input type="time" value={reportingTime} onChange={(e) => setReportingTime(e.target.value)} className="mt-1.5 w-full rounded px-3 py-2.5 outline-none" style={inputStyle} />
            </label>
            <label className="block text-xs font-semibold" style={{ color: C.text }}>Start time
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="mt-1.5 w-full rounded px-3 py-2.5 outline-none" style={inputStyle} />
            </label>
            <label className="block text-xs font-semibold" style={{ color: C.text }}>End time
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="mt-1.5 w-full rounded px-3 py-2.5 outline-none" style={inputStyle} />
            </label>
          </div>
          <label className="block text-xs font-semibold" style={{ color: C.text }}>Batch name
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Day 1 morning roster" className="mt-1.5 w-full rounded px-3 py-2.5 outline-none" style={inputStyle} />
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-2"><GhostBtn onClick={onClose}>Cancel</GhostBtn><PrimaryBtn disabled={!canCreate} onClick={() => onCreate({ id: `BAT-${String(Date.now()).slice(-4)}`, event, plan, name, shift, date, reportingTime, startTime, endTime, shifts: 0, volunteers: 0, created: 'Today', status: 'Draft' })}>Create batch</PrimaryBtn></div>
      </Card>
    </div>
  )
}

function BatchWorkspace({ batch, onBack, onUpdate }: { batch: RosterBatch; onBack: () => void; onUpdate: (batch: RosterBatch) => void }) {
  const [pulled, setPulled] = useState(batch.volunteers > 0)
  const [validationResolved, setValidationResolved] = useState(batch.status === 'Published')
  const [sessions, setSessions] = useState(batch.shifts)
  const [published, setPublished] = useState(batch.status === 'Published')
  const assignedCount = batch.event === 'National Swimming Open' ? 75 : batch.event === 'Regional Cycling Tour' ? 50 : 120
  const detailsComplete = Boolean(batch.date && batch.reportingTime && batch.startTime && batch.endTime)
  const readyToPublish = detailsComplete && pulled && validationResolved && sessions > 0
  const pullAssignments = () => {
    setPulled(true)
    onUpdate({ ...batch, volunteers: assignedCount })
  }
  const publish = () => { setPublished(true); onUpdate({ ...batch, volunteers: assignedCount, shifts: sessions, status: 'Published' }) }
  const steps = [
    { label: 'Shift details', complete: detailsComplete },
    { label: 'Pull volunteers', complete: pulled },
    { label: 'Validate', complete: validationResolved },
    { label: 'Attendance session', complete: sessions > 0 },
    { label: 'Publish', complete: published },
  ]

  return (
    <Section>
      <PageHeader title={batch.name} subtitle={`${batch.event} · ${batch.shift} · ${batch.date}`} actions={<GhostBtn small onClick={onBack}>← Back to batches</GhostBtn>} />
      <Card className="p-5 mb-5">
        <div className="flex items-start">
          {steps.map((step, index) => (
            <div key={step.label} className="flex flex-1 items-start last:flex-none">
              <div className="flex flex-col items-center shrink-0">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: step.complete ? C.indigo : C.border, color: step.complete ? C.white : C.muted }}>{step.complete ? '✓' : index + 1}</div>
                <span className="mt-2 text-xs text-center font-semibold" style={{ color: step.complete ? C.indigo : C.muted }}>{step.label}</span>
              </div>
              {index < steps.length - 1 && <div className="h-0.5 flex-1 mt-4 mx-2" style={{ backgroundColor: step.complete ? C.indigo : C.border }} />}
            </div>
          ))}
        </div>
      </Card>
      <div className="grid grid-cols-3 gap-4 mb-5">
        <KpiCard label="Assigned volunteers" value={String(assignedCount)} sub="From Assignment Management" />
        <KpiCard label="Rostered" value={pulled ? String(assignedCount) : '0'} color={pulled ? '#10B981' : C.orange} sub={pulled ? 'Ready for sessions' : 'Not yet pulled'} />
        <KpiCard label="Attendance sessions" value={String(sessions)} color={sessions ? C.indigo : '#EF4444'} sub={sessions ? 'Configured' : 'Required before publish'} />
      </div>
      <Card className="p-5 mb-5">
        <div className="flex items-start justify-between"><div><p className="text-sm font-bold" style={{ color: C.indigo }}>1. Shift details</p><p className="text-xs mt-1" style={{ color: C.muted }}>Schedule and reporting details used for volunteer communications and attendance.</p></div><StatusBadge status={detailsComplete ? 'Complete' : 'Draft'} /></div>
        <div className="mt-4 grid grid-cols-4 gap-3 text-xs">
          {[['Shift', batch.shift], ['Report', batch.reportingTime], ['Work hours', `${batch.startTime}–${batch.endTime}`], ['Plan', batch.plan]].map(([label, value]) => <div key={label} className="rounded-lg p-3" style={{ backgroundColor: C.bg }}><p style={{ color: C.muted }}>{label}</p><p className="mt-1 font-semibold" style={{ color: C.text }}>{value}</p></div>)}
        </div>
      </Card>
      <Card className="p-5 mb-5">
        <p className="text-sm font-bold" style={{ color: C.indigo }}>2. Pull confirmed assignments</p>
        <p className="text-xs mt-1" style={{ color: C.muted }}>Only confirmed volunteers assigned to this requirement plan are brought into the roster.</p>
        <div className="mt-4 flex items-center justify-between rounded-lg p-4" style={{ backgroundColor: C.bg }}>
          <div><p className="text-sm font-semibold" style={{ color: C.text }}>{pulled ? `${assignedCount} assignments pulled into this batch` : `${assignedCount} eligible assignments available`}</p><p className="text-xs mt-1" style={{ color: C.muted }}>{batch.plan}</p></div>
          <AccentBtn onClick={pullAssignments} disabled={pulled}>{pulled ? 'Assignments pulled' : 'Pull assignments'}</AccentBtn>
        </div>
      </Card>
      <Card className="p-5 mb-5" style={{ border: `1px solid ${validationResolved ? '#A7F3D0' : '#FDE2C1'}` }}>
        <div className="flex items-start justify-between"><div><p className="text-sm font-bold" style={{ color: C.indigo }}>3. Validate roster readiness</p><p className="text-xs mt-1" style={{ color: C.muted }}>{validationResolved ? 'Coverage, eligibility, and conflicts have been reviewed.' : 'Resolve the checks below before creating attendance sessions.'}</p></div><StatusBadge status={validationResolved ? 'Complete' : 'Needs Action'} /></div>
        {!validationResolved && <div className="mt-4 rounded-lg p-4" style={{ backgroundColor: '#FFF7ED' }}><p className="text-xs font-semibold" style={{ color: '#92400E' }}>{pulled ? 'Review 2 items: confirm reserve coverage and acknowledge no overlap conflicts.' : 'Pull confirmed assignments first to validate coverage and volunteer conflicts.'}</p><AccentBtn onClick={() => setValidationResolved(true)} disabled={!pulled} small>{pulled ? 'Mark validation resolved' : 'Awaiting assignments'}</AccentBtn></div>}
      </Card>
      <Card className="p-5 mb-5">
        <div className="flex items-center justify-between"><div><p className="text-sm font-bold" style={{ color: C.indigo }}>4. Create attendance session</p><p className="text-xs mt-1" style={{ color: C.muted }}>Sessions make rostered volunteers available for check-in and check-out.</p></div><PrimaryBtn disabled={!validationResolved} onClick={() => setSessions((count) => count + 1)}>+ Add session</PrimaryBtn></div>
        {sessions === 0 ? <p className="text-xs mt-4" style={{ color: C.muted }}>No sessions yet. Add a session before publishing this roster.</p> : <div className="mt-4 flex flex-wrap gap-2">{Array.from({ length: sessions }, (_, index) => <span key={index} className="rounded-full px-3 py-1.5 text-xs font-semibold" style={{ backgroundColor: '#EEF2FF', color: C.indigo }}>Session {index + 1} · Attendance ready</span>)}</div>}
      </Card>
      <Card className="p-5" style={{ border: `1px solid ${readyToPublish ? '#A7F3D0' : '#FDE2C1'}` }}>
        <div className="flex items-center justify-between"><div><p className="text-sm font-bold" style={{ color: C.indigo }}>5. Publish to Attendance Management</p><p className="text-xs mt-1" style={{ color: C.muted }}>{readyToPublish ? 'All checks have passed. Volunteers and the attendance session are ready to publish.' : 'Complete every step before publishing.'}</p><div className="mt-3 flex gap-3 text-xs" style={{ color: C.muted }}>{[['Details', detailsComplete], ['Volunteers', pulled], ['Validation', validationResolved], ['Session', sessions > 0]].map(([label, complete]) => <span key={label as string} style={{ color: complete ? '#059669' : C.muted }}>{complete ? '✓' : '○'} {label as string}</span>)}</div></div><PrimaryBtn disabled={!readyToPublish || published} onClick={publish}>{published ? 'Published' : 'Publish roster'}</PrimaryBtn></div>
      </Card>
    </Section>
  )
}

export function RosterBatches() {
  const [batches, setBatches] = useState(BATCHES)
  const [creating, setCreating] = useState(false)
  const [activeBatch, setActiveBatch] = useState<RosterBatch | null>(null)
  const updateBatch = (updated: RosterBatch) => { setBatches((current) => current.map((batch) => batch.id === updated.id ? updated : batch)); setActiveBatch(updated) }
  if (activeBatch) return <BatchWorkspace batch={activeBatch} onBack={() => setActiveBatch(null)} onUpdate={updateBatch} />
  const cols: ColDef[] = [
    { key: 'id', label: 'Batch ID', width: '90px' },
    { key: 'name', label: 'Batch Name' },
    { key: 'event', label: 'Event' },
    { key: 'plan', label: 'Requirement Plan' },
    { key: 'shifts', label: 'Shifts' },
    { key: 'volunteers', label: 'Volunteers' },
    { key: 'created', label: 'Created' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-1.5">
          <button onClick={() => setActiveBatch(row as RosterBatch)} className="text-xs px-2 py-1 rounded font-semibold" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>Open</button>
        </div>
      ),
    },
  ]
  return (
    <Section>
      <PageHeader
        title="Roster Batches"
        subtitle="Pull assigned volunteers into attendance-ready sessions"
        actions={<PrimaryBtn small onClick={() => setCreating(true)}>+ Create Batch</PrimaryBtn>}
      />
      <FilterBar filters={['All Events', 'All Status']} />
      <Card className="p-5">
        <DataTable cols={cols} rows={batches} />
      </Card>
      {creating && <CreateBatchModal onClose={() => setCreating(false)} onCreate={(batch) => { setBatches((current) => [batch, ...current]); setCreating(false); setActiveBatch(batch) }} />}
    </Section>
  )
}

// ─── Roster Grid ───────────────────────────────────────────────────────────────
const SHIFTS = ['Day 1 AM', 'Day 1 PM', 'Day 2 AM', 'Day 2 PM', 'Day 3 AM', 'Day 3 PM']
const GRID_VOLUNTEERS = ['Arjun Kumar', 'Sneha Mehta', 'Rahul Verma', 'Priya Desai', 'Nikhil Kulkarni', 'Ananya Singh', 'Deepak Nair', 'Kavita Iyer']
type CellState = 'rostered' | 'pending' | ''

const INITIAL_GRID: Record<string, Record<string, CellState>> = {}
GRID_VOLUNTEERS.forEach((v) => {
  INITIAL_GRID[v] = {}
  SHIFTS.forEach((s, i) => {
    INITIAL_GRID[v][s] = i % 3 === 0 ? 'rostered' : i % 3 === 1 ? 'pending' : ''
  })
})

const cellColors: Record<CellState, string> = {
  rostered: '#10B981',
  pending: C.orange,
  '': C.border,
}

export function RosterGrid() {
  return (
    <Section>
      <PageHeader
        title="Roster Grid"
        subtitle="Published roster preview for Attendance Management"
        actions={
          <>
            <GhostBtn small>↓ Export</GhostBtn>
          </>
        }
      />
      <FilterBar filters={['All Roles', 'All Sessions', 'Roster Status']} />
      <Card className="p-5">
        <div className="flex gap-4 text-xs mb-4">
          {[['rostered', 'Rostered for attendance'], ['pending', 'Awaiting session'], ['', 'Not rostered']].map(([k, l]) => (
            <div key={k} className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: cellColors[k as CellState] }} />
              <span style={{ color: C.text }}>{l}</span>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="text-xs border-collapse">
            <thead>
              <tr>
                <th className="sticky left-0 bg-white text-left py-2 pr-4 font-bold min-w-36" style={{ color: C.muted, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  Volunteer
                </th>
                {SHIFTS.map((s) => (
                  <th key={s} className="px-1 py-2 font-bold text-center" style={{ color: C.muted, fontFamily: 'Plus Jakarta Sans, sans-serif', minWidth: 80 }}>
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GRID_VOLUNTEERS.map((vol, ri) => (
                <tr key={vol} style={{ backgroundColor: ri % 2 === 1 ? C.bg : C.white }}>
                  <td className="sticky left-0 py-2 pr-4 font-semibold" style={{ color: C.indigo, backgroundColor: ri % 2 === 1 ? C.bg : C.white }}>
                    {vol}
                  </td>
                  {SHIFTS.map((sh) => {
                    const state = INITIAL_GRID[vol][sh]
                    return (
                      <td key={sh} className="px-1 py-1 text-center">
                        <span
                          className="flex w-full h-7 rounded items-center justify-center text-white font-semibold"
                          style={{ backgroundColor: cellColors[state], fontSize: 9 }}
                          title={`${vol} — ${sh}: ${state || 'not rostered'}`}
                        >
                          {state === 'rostered' ? '✓' : state === 'pending' ? '!' : ''}
                        </span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Section>
  )
}

// ─── Roster Reports ────────────────────────────────────────────────────────────
export function RosterReports() {
  return (
    <Section>
      <PageHeader
        title="Roster Reports"
        subtitle="Shift coverage analytics"
        actions={
          <>
            <GhostBtn small>↓ CSV</GhostBtn>
            <GhostBtn small>↓ PDF</GhostBtn>
          </>
        }
      />
      <div className="grid grid-cols-3 gap-4 mb-5">
        <KpiCard label="Avg Coverage" value="87%" color="#10B981" />
        <KpiCard label="Total Shift-Hours" value="1,248" />
        <KpiCard label="Under-staffed Shifts" value="11" color={C.orange} />
      </div>
      <Card className="p-5">
        <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Coverage by Shift</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={coverageData} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="shift" tick={{ fontSize: 10, fill: C.muted }} />
            <YAxis tick={{ fontSize: 10, fill: C.muted }} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
            <Bar dataKey="filled" fill={C.indigo} name="Filled" radius={[2, 2, 0, 0]} />
            <Bar dataKey="required" fill={`${C.orange}60`} name="Required" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </Section>
  )
}
