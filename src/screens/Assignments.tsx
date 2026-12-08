import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell,
} from 'recharts'
import {
  Card, StatusBadge, PageHeader, PrimaryBtn, GhostBtn,
  KpiCard, DataTable, Section, C, ColDef,
} from '../components/shared'

// ─── Data ──────────────────────────────────────────────────────────────────────
const EVENTS_OPTS = [
  { id: 'EVT-001', name: 'World Athletics Championship', sport: '🏃', date: '15–20 Aug 2026', status: 'Live', plans: 3 },
  { id: 'EVT-002', name: 'National Swimming Open', sport: '🏊', date: '5–8 Sep 2026', status: 'Open', plans: 2 },
  { id: 'EVT-003', name: 'Regional Cycling Tour', sport: '🚴', date: '12 Sep 2026', status: 'Published', plans: 1 },
  { id: 'EVT-004', name: 'Youth Basketball League', sport: '🏀', date: '1–10 Oct 2026', status: 'Draft', plans: 0 },
]

const PLANS_BY_EVENT: Record<string, { id: string; name: string; status: string; filled: number; total: number }[]> = {
  'EVT-001': [
    { id: 'PLN-001', name: 'Opening Ceremony Plan', status: 'In Progress', filled: 85, total: 120 },
    { id: 'PLN-002', name: 'Field Events Plan', status: 'In Progress', filled: 60, total: 90 },
    { id: 'PLN-003', name: 'Medical & Support Plan', status: 'Filled', filled: 40, total: 40 },
  ],
  'EVT-002': [
    { id: 'PLN-004', name: 'Poolside Marshal Plan', status: 'In Progress', filled: 65, total: 80 },
    { id: 'PLN-005', name: 'Registration Desk Plan', status: 'Filled', filled: 30, total: 30 },
  ],
  'EVT-003': [
    { id: 'PLN-006', name: 'Route Marshal Plan', status: 'Pending', filled: 0, total: 50 },
  ],
  'EVT-004': [],
}

const REQUIREMENTS_BY_PLAN: Record<string, { id: string; role: string; filled: number; total: number; shift: string; status: string }[]> = {
  'PLN-001': [
    { id: 'RQ-001', role: 'Marshal', filled: 60, total: 80, shift: 'Morning', status: 'In Progress' },
    { id: 'RQ-002', role: 'Registration', filled: 25, total: 40, shift: 'Afternoon', status: 'In Progress' },
  ],
  'PLN-002': [
    { id: 'RQ-003', role: 'Logistics', filled: 40, total: 60, shift: 'Morning', status: 'In Progress' },
    { id: 'RQ-004', role: 'Media', filled: 20, total: 30, shift: 'Full Day', status: 'In Progress' },
  ],
  'PLN-003': [
    { id: 'RQ-005', role: 'Medical', filled: 40, total: 40, shift: 'Full Day', status: 'Filled' },
  ],
  'PLN-004': [
    { id: 'RQ-006', role: 'Marshal', filled: 45, total: 60, shift: 'Morning', status: 'In Progress' },
    { id: 'RQ-007', role: 'Logistics', filled: 20, total: 20, shift: 'Afternoon', status: 'Filled' },
  ],
  'PLN-005': [
    { id: 'RQ-008', role: 'Registration', filled: 30, total: 30, shift: 'Full Day', status: 'Filled' },
  ],
  'PLN-006': [
    { id: 'RQ-009', role: 'Transport', filled: 0, total: 50, shift: 'Morning', status: 'Pending' },
  ],
}

const VOLUNTEERS_POOL = [
  { id: 'VLN-001', name: 'Arjun Kumar', zone: 'North Zone', skills: ['Marshal', 'Logistics'], status: 'Available' },
  { id: 'VLN-002', name: 'Sneha Mehta', zone: 'West Zone', skills: ['Registration'], status: 'Available' },
  { id: 'VLN-003', name: 'Rahul Verma', zone: 'East Zone', skills: ['Medical', 'Marshal'], status: 'Assigned' },
  { id: 'VLN-004', name: 'Priya Desai', zone: 'South Zone', skills: ['Media', 'Registration'], status: 'Available' },
  { id: 'VLN-005', name: 'Nikhil Kulkarni', zone: 'North Zone', skills: ['Logistics', 'Transport'], status: 'Available' },
  { id: 'VLN-006', name: 'Ananya Singh', zone: 'Central Zone', skills: ['Marshal'], status: 'Available' },
]

const fulfillData = [
  { role: 'Marshal', required: 120, assigned: 98 },
  { role: 'Medical', required: 40, assigned: 40 },
  { role: 'Logistics', required: 80, assigned: 55 },
  { role: 'Registration', required: 30, assigned: 30 },
  { role: 'Transport', required: 20, assigned: 8 },
  { role: 'Media', required: 15, assigned: 12 },
]

const offerPie = [
  { name: 'Accepted', value: 380, color: '#10B981' },
  { name: 'Pending', value: 145, color: C.orange },
  { name: 'Rejected', value: 62, color: '#EF4444' },
]

// ─── Assignment Dashboard ──────────────────────────────────────────────────────
export function AssignmentDashboard() {
  const activityFeed = [
    { msg: 'Arjun Kumar accepted marshal role for World Athletics', time: '2h ago' },
    { msg: 'Sneha Mehta offer sent for Swimming Open', time: '4h ago' },
    { msg: 'Nikhil Kulkarni rejected basketball medical offer', time: '6h ago' },
    { msg: '45 offers sent in bulk for World Athletics marshal', time: '1d ago' },
    { msg: 'Auto-assignment completed for Cycling Tour logistics', time: '1d ago' },
  ]

  return (
    <Section>
      <PageHeader title="Assignment Dashboard" subtitle="Volunteer offer and assignment overview" />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard label="Total Assignments" value="587" />
        <KpiCard label="Accepted" value="380" color="#10B981" sub="64.7% acceptance rate" />
        <KpiCard label="Pending Offers" value="145" color={C.orange} sub="Awaiting response" />
        <KpiCard label="Rejected" value="62" color="#EF4444" sub="Needs reassignment" />
      </div>
      <div className="grid grid-cols-5 gap-5">
        <Card className="col-span-3 p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Role Fulfillment</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={fulfillData} barSize={14} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: C.muted }} />
              <YAxis dataKey="role" type="category" tick={{ fontSize: 10, fill: C.muted }} width={80} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
              <Bar dataKey="required" fill={`${C.indigo}30`} name="Required" radius={[0, 2, 2, 0]} />
              <Bar dataKey="assigned" fill={C.orange} name="Assigned" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="col-span-2 p-5">
          <p className="text-sm font-bold mb-1" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Offer Status</p>
          <div className="flex justify-center my-2">
            <PieChart width={160} height={160}>
              <Pie data={offerPie} cx={75} cy={75} innerRadius={45} outerRadius={70} paddingAngle={2} dataKey="value" stroke="none">
                {offerPie.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
            </PieChart>
          </div>
          <div className="space-y-2">
            {offerPie.map((d) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-xs" style={{ color: C.text }}>{d.name}</span>
                </div>
                <span className="text-xs font-bold" style={{ color: C.indigo }}>{d.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t" style={{ borderColor: C.border }}>
            <p className="text-xs font-semibold mb-2" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Recent Activity</p>
            {activityFeed.slice(0, 3).map((a, i) => (
              <div key={i} className="flex gap-2 py-1.5 border-b last:border-0" style={{ borderColor: C.bg }}>
                <span className="text-xs" style={{ color: C.text }}>{a.msg}</span>
                <span className="text-xs shrink-0" style={{ color: C.muted }}>{a.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Section>
  )
}

// ─── Fill Progress Bar helper ──────────────────────────────────────────────────
function FillBar({ filled, total }: { filled: number; total: number }) {
  const pct = total > 0 ? Math.round((filled / total) * 100) : 0
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs" style={{ color: C.muted }}>{filled}/{total} filled</span>
        <span className="text-xs font-bold" style={{ color: pct === 100 ? '#10B981' : pct > 60 ? C.orange : '#EF4444' }}>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ backgroundColor: C.border }}>
        <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: pct === 100 ? '#10B981' : pct > 60 ? C.orange : '#EF4444' }} />
      </div>
    </div>
  )
}

// ─── Breadcrumb context bar ────────────────────────────────────────────────────
function ContextBar({ steps }: { steps: { label: string; value: string }[] }) {
  return (
    <div className="flex items-center gap-1.5 mb-5 text-xs" style={{ color: C.muted }}>
      {steps.map((s, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span>›</span>}
          <span
            className="font-semibold px-2 py-0.5 rounded"
            style={{
              backgroundColor: i === steps.length - 1 ? '#EEF2FF' : C.bg,
              color: i === steps.length - 1 ? C.indigo : C.text,
            }}
          >
            {s.label}: {s.value}
          </span>
        </span>
      ))}
    </div>
  )
}

// ─── Assignments — Event → Plan → Requirement → Volunteer picker ───────────────
export function Assignments() {
  const [selectedEvent, setSelectedEvent] = useState<typeof EVENTS_OPTS[0] | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS_BY_EVENT['EVT-001'][0] | null>(null)
  const [selectedReq, setSelectedReq] = useState<typeof REQUIREMENTS_BY_PLAN['PLN-001'][0] | null>(null)

  const plans = selectedEvent ? (PLANS_BY_EVENT[selectedEvent.id] ?? []) : []
  const requirements = selectedPlan ? (REQUIREMENTS_BY_PLAN[selectedPlan.id] ?? []) : []

  const handleEventChange = (eventId: string) => {
    setSelectedEvent(EVENTS_OPTS.find((event) => event.id === eventId) ?? null)
    setSelectedPlan(null)
    setSelectedReq(null)
  }

  const handlePlanChange = (planId: string) => {
    setSelectedPlan(plans.find((plan) => plan.id === planId) ?? null)
    setSelectedReq(null)
  }

  const goBackToRequirements = () => setSelectedReq(null)

  return (
    <Section>
      <PageHeader
        title="Assignments"
        subtitle="Match volunteers to event requirements"
        actions={selectedReq ? <GhostBtn small onClick={goBackToRequirements}>← Back</GhostBtn> : undefined}
      />

      <Card className="p-4 mb-5">
        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs font-semibold mb-1.5" style={{ color: C.text }}>Event</span>
            <select
              aria-label="Filter assignments by event"
              value={selectedEvent?.id ?? ''}
              onChange={(event) => handleEventChange(event.target.value)}
              className="w-full rounded px-3 py-2 text-xs outline-none bg-white"
              style={{ border: `1px solid ${C.border}`, color: C.text }}
            >
              <option value="">Select an event</option>
              {EVENTS_OPTS.map((event) => <option key={event.id} value={event.id}>{event.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="block text-xs font-semibold mb-1.5" style={{ color: C.text }}>Requirement plan</span>
            <select
              aria-label="Filter assignments by requirement plan"
              value={selectedPlan?.id ?? ''}
              onChange={(event) => handlePlanChange(event.target.value)}
              disabled={!selectedEvent || plans.length === 0}
              className="w-full rounded px-3 py-2 text-xs outline-none bg-white disabled:cursor-not-allowed disabled:opacity-60"
              style={{ border: `1px solid ${C.border}`, color: C.text }}
            >
              <option value="">{selectedEvent ? 'Select a plan' : 'Select an event first'}</option>
              {plans.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}</option>)}
            </select>
          </label>
        </div>
      </Card>

      {selectedEvent && selectedPlan && !selectedReq && (
        <div className="grid grid-cols-12 gap-5 mb-5">
          <Card className="col-span-4 p-4">
            <p className="text-xs font-bold" style={{ color: C.indigo }}>Selected event</p>
            <p className="text-sm font-bold mt-2" style={{ color: C.text }}>{selectedEvent.name}</p>
            <p className="text-xs mt-1" style={{ color: C.muted }}>{selectedEvent.date}</p>
          </Card>
          <Card className="col-span-5 p-4">
            <p className="text-xs font-bold" style={{ color: C.indigo }}>Requirement plan</p>
            <div className="flex gap-2 flex-wrap mt-2">
              {plans.map((plan) => <button key={plan.id} onClick={() => setSelectedPlan(plan)} className="text-xs px-3 py-2 rounded font-semibold" style={{ backgroundColor: selectedPlan.id === plan.id ? C.indigo : C.bg, color: selectedPlan.id === plan.id ? C.white : C.text }}>{plan.name}</button>)}
            </div>
          </Card>
          <Card className="col-span-3 p-4" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDE2C1' }}>
            <p className="text-xs font-bold" style={{ color: '#9A4B08' }}>Open volunteer slots</p>
            <p className="text-3xl font-bold mt-1" style={{ color: C.orange }}>{requirements.reduce((sum, req) => sum + req.total - req.filled, 0)}</p>
            <p className="text-xs mt-1" style={{ color: C.muted }}>across this plan</p>
          </Card>
        </div>
      )}

      {/* Step 1: Event cards */}
      {false && !selectedEvent && (
        <div className="grid grid-cols-2 gap-4">
          {EVENTS_OPTS.map((ev) => (
            <Card
              key={ev.id}
              className="p-5 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => ev.plans > 0 ? setSelectedEvent(ev) : undefined}
              style={{ opacity: ev.plans === 0 ? 0.5 : 1 }}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{ev.sport}</span>
                  <div>
                    <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{ev.name}</p>
                    <p className="text-xs" style={{ color: C.muted }}>{ev.date}</p>
                  </div>
                </div>
                <StatusBadge status={ev.status} />
              </div>
              <div className="flex justify-between items-center pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
                <span className="text-xs" style={{ color: C.muted }}>{ev.plans} plan{ev.plans !== 1 ? 's' : ''}</span>
                {ev.plans > 0
                  ? <span className="text-xs font-semibold" style={{ color: C.orange }}>Select →</span>
                  : <span className="text-xs" style={{ color: C.muted }}>No plans yet</span>
                }
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Step 2: Plan cards */}
      {false && selectedEvent && !selectedPlan && (
        <div className="grid grid-cols-2 gap-4">
          {plans.length === 0 && (
            <p className="text-xs" style={{ color: C.muted }}>No requirement plans for this event yet.</p>
          )}
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className="p-5 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedPlan(plan)}
            >
              <div className="flex justify-between items-start mb-3">
                <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{plan.name}</p>
                <StatusBadge status={plan.status} />
              </div>
              <FillBar filled={plan.filled} total={plan.total} />
              <p className="text-xs mt-3" style={{ color: C.orange }}>Select plan →</p>
            </Card>
          ))}
        </div>
      )}

      {!selectedEvent && <p className="text-xs" style={{ color: C.muted }}>Select an event and requirement plan to view assignments.</p>}
      {selectedEvent && !selectedPlan && <p className="text-xs" style={{ color: C.muted }}>{plans.length === 0 ? 'No requirement plans for this event yet.' : 'Select a requirement plan to view assignments.'}</p>}

      {/* Requirement cards */}
      {selectedPlan && !selectedReq && (
        <div className="grid grid-cols-2 gap-4">
          {requirements.map((req) => (
            <Card
              key={req.id}
              className="p-5 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedReq(req)}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{req.role}</p>
                  <p className="text-xs" style={{ color: C.muted }}>Shift: {req.shift}</p>
                </div>
                <StatusBadge status={req.status} />
              </div>
              <FillBar filled={req.filled} total={req.total} />
              <button
                type="button"
                onClick={() => setSelectedReq(req)}
                className="mt-4 w-full rounded-md px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{ backgroundColor: C.indigo }}
              >
                Assign volunteers →
              </button>
            </Card>
          ))}
        </div>
      )}

      {/* Step 4: Volunteer assignment table */}
      {selectedReq && (
        <>
          <div className="p-3 rounded-lg mb-4 flex items-center justify-between" style={{ backgroundColor: '#EEF2FF', border: `1px solid ${C.indigo}20` }}>
            <div>
              <p className="text-xs font-bold" style={{ color: C.indigo }}>
                {selectedReq.role} · {selectedReq.shift} shift
              </p>
              <p className="text-xs mt-0.5" style={{ color: C.text }}>
                {selectedReq.total - selectedReq.filled} open slots remaining
              </p>
            </div>
            <FillBar filled={selectedReq.filled} total={selectedReq.total} />
          </div>
          <Card className="p-5">
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Available Volunteers</p>
              <div
                className="flex items-center gap-2 rounded px-3 py-1.5"
                style={{ border: `1px solid ${C.border}`, backgroundColor: C.white }}
              >
                <span style={{ color: C.muted, fontSize: 12 }}>🔍</span>
                <input type="text" placeholder="Search volunteers…" className="bg-transparent outline-none text-xs" style={{ color: C.textPrimary, width: 180 }} />
              </div>
            </div>
            <DataTable
              cols={[
                { key: 'id', label: 'ID', width: '90px' },
                {
                  key: 'name', label: 'Volunteer',
                  render: (_, r) => (
                    <div>
                      <p className="text-xs font-semibold" style={{ color: C.indigo }}>{r.name as string}</p>
                      <p className="text-xs" style={{ color: C.muted }}>{r.zone as string}</p>
                    </div>
                  ),
                },
                {
                  key: 'skills', label: 'Skills',
                  render: (v) => (
                    <div className="flex flex-wrap gap-1">
                      {(v as string[]).map((s) => (
                        <span key={s} className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: C.bg, color: C.text }}>{s}</span>
                      ))}
                    </div>
                  ),
                },
                { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
                {
                  key: 'action', label: 'Assign',
                  render: (_, r) => (
                    r.status === 'Available'
                      ? <button className="text-xs px-3 py-1 rounded font-semibold text-white" style={{ backgroundColor: C.indigo }}>+ Assign</button>
                      : <span className="text-xs" style={{ color: C.muted }}>Already assigned</span>
                  ),
                },
              ] as ColDef[]}
              rows={VOLUNTEERS_POOL as unknown as Record<string, unknown>[]}
              selectable
            />
          </Card>
        </>
      )}
    </Section>
  )
}

// ─── Offer Tracking — same 3-level context flow ───────────────────────────────
const OFFERS_BY_REQ: Record<string, { id: string; volunteer: string; zone: string; offered: string; status: string; deadline: string }[]> = {
  'RQ-001': [
    { id: 'OFR-001', volunteer: 'Sneha Mehta', zone: 'West Zone', offered: '12 Jul', status: 'Pending', deadline: '2 days' },
    { id: 'OFR-002', volunteer: 'Nikhil Kulkarni', zone: 'North Zone', offered: '11 Jul', status: 'Rejected', deadline: 'Expired' },
    { id: 'OFR-003', volunteer: 'Ananya Singh', zone: 'Central Zone', offered: '15 Jul', status: 'Pending', deadline: '5 days' },
  ],
  'RQ-003': [
    { id: 'OFR-004', volunteer: 'Deepak Nair', zone: 'South Zone', offered: '14 Jul', status: 'Pending', deadline: '3 days' },
  ],
}

export function OfferTracking() {
  const [selectedEvent, setSelectedEvent] = useState<typeof EVENTS_OPTS[0] | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS_BY_EVENT['EVT-001'][0] | null>(null)
  const [selectedReq, setSelectedReq] = useState<typeof REQUIREMENTS_BY_PLAN['PLN-001'][0] | null>(null)

  const goBack = () => {
    if (selectedReq) { setSelectedReq(null); return }
    if (selectedPlan) { setSelectedPlan(null); return }
    setSelectedEvent(null)
  }

  const plans = selectedEvent ? (PLANS_BY_EVENT[selectedEvent.id] ?? []) : []
  const requirements = selectedPlan ? (REQUIREMENTS_BY_PLAN[selectedPlan.id] ?? []) : []
  const offers = selectedReq ? (OFFERS_BY_REQ[selectedReq.id] ?? []) : []

  const offerCols: ColDef[] = [
    { key: 'id', label: 'Offer ID', width: '90px' },
    { key: 'volunteer', label: 'Volunteer' },
    { key: 'zone', label: 'Zone' },
    { key: 'offered', label: 'Offered On' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'deadline', label: 'Deadline',
      render: (v) => (
        <span className="text-xs font-semibold" style={{ color: v === 'Expired' ? '#EF4444' : C.orange }}>
          {v as string}
        </span>
      ),
    },
    {
      key: 'actions', label: 'Actions',
      render: () => (
        <div className="flex gap-1.5">
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}>Resend</button>
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#FEE2E2', color: '#991B1B' }}>Withdraw</button>
        </div>
      ),
    },
  ]

  return (
    <Section>
      <PageHeader
        title="Offer Tracking"
        subtitle={
          selectedReq ? `Offers for ${selectedReq.role}`
          : selectedPlan ? 'Select a requirement'
          : selectedEvent ? 'Select a requirement plan'
          : 'Select an event'
        }
        actions={
          <>
            {selectedEvent && <GhostBtn small onClick={goBack}>← Back</GhostBtn>}
            {selectedReq && <PrimaryBtn small>Send Bulk Offer</PrimaryBtn>}
          </>
        }
      />

      {selectedEvent && (
        <ContextBar steps={[
          { label: 'Event', value: selectedEvent.name },
          ...(selectedPlan ? [{ label: 'Plan', value: selectedPlan.name }] : []),
          ...(selectedReq ? [{ label: 'Requirement', value: `${selectedReq.role} (${selectedReq.shift})` }] : []),
        ]} />
      )}

      {/* Step 1: Events */}
      {!selectedEvent && (
        <div className="grid grid-cols-2 gap-4">
          {EVENTS_OPTS.map((ev) => (
            <Card
              key={ev.id}
              className="p-5 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => ev.plans > 0 ? setSelectedEvent(ev) : undefined}
              style={{ opacity: ev.plans === 0 ? 0.5 : 1 }}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{ev.sport}</span>
                  <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{ev.name}</p>
                </div>
                <StatusBadge status={ev.status} />
              </div>
              <p className="text-xs" style={{ color: C.muted }}>{ev.date}</p>
            </Card>
          ))}
        </div>
      )}

      {/* Step 2: Plans */}
      {selectedEvent && !selectedPlan && (
        <div className="grid grid-cols-2 gap-4">
          {plans.map((plan) => (
            <Card key={plan.id} className="p-5 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedPlan(plan)}>
              <div className="flex justify-between items-start mb-3">
                <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{plan.name}</p>
                <StatusBadge status={plan.status} />
              </div>
              <FillBar filled={plan.filled} total={plan.total} />
            </Card>
          ))}
        </div>
      )}

      {/* Step 3: Requirements */}
      {selectedPlan && !selectedReq && (
        <div className="grid grid-cols-2 gap-4">
          {requirements.map((req) => (
            <Card key={req.id} className="p-5 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedReq(req)}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{req.role}</p>
                  <p className="text-xs" style={{ color: C.muted }}>Shift: {req.shift}</p>
                </div>
                <StatusBadge status={req.status} />
              </div>
              <FillBar filled={req.filled} total={req.total} />
            </Card>
          ))}
        </div>
      )}

      {/* Step 4: Offer list */}
      {selectedReq && (
        <Card className="p-5">
          {offers.length === 0
            ? <p className="text-xs text-center py-8" style={{ color: C.muted }}>No offers for this requirement yet.</p>
            : <DataTable cols={offerCols} rows={offers as unknown as Record<string, unknown>[]} selectable />
          }
        </Card>
      )}
    </Section>
  )
}

// ─── Assignment Reports ────────────────────────────────────────────────────────
export function AssignmentReports() {
  const acceptData = [
    { event: 'World Athletics', rate: 89 },
    { event: 'Swimming Open', rate: 76 },
    { event: 'Cycling Tour', rate: 91 },
    { event: 'Basketball', rate: 0 },
    { event: 'Kabaddi', rate: 83 },
  ]
  return (
    <Section>
      <PageHeader
        title="Assignment Reports"
        subtitle="Offer acceptance and assignment analytics"
        actions={
          <>
            <GhostBtn small>↓ CSV</GhostBtn>
            <GhostBtn small>↓ PDF</GhostBtn>
          </>
        }
      />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard label="Total Offers Sent" value="587" />
        <KpiCard label="Acceptance Rate" value="64.7%" color="#10B981" />
        <KpiCard label="Avg Response Time" value="18h" color={C.orange} />
        <KpiCard label="Pending > 48h" value="23" color="#EF4444" />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <Card className="p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Role Fulfillment</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={fulfillData} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="role" tick={{ fontSize: 9, fill: C.muted }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
              <Bar dataKey="required" fill={`${C.indigo}40`} name="Required" radius={[2, 2, 0, 0]} />
              <Bar dataKey="assigned" fill={C.indigo} name="Assigned" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Acceptance Rate by Event</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={acceptData} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="event" tick={{ fontSize: 9, fill: C.muted }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted }} domain={[0, 100]} />
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ fontSize: 11, borderRadius: 6 }} />
              <Bar dataKey="rate" fill={C.orange} name="Acceptance %" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </Section>
  )
}
