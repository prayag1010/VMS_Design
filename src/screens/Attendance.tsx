import { useState } from 'react'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  LineChart, Line,
} from 'recharts'
import {
  Card, StatusBadge, Avatar, PageHeader, PrimaryBtn, AccentBtn, GhostBtn,
  FilterBar, KpiCard, DataTable, Pagination, Section, C, ColDef,
} from '../components/shared'

// ─── Attendance Flow ───────────────────────────────────────────────────────────
const ATTENDANCE_FLOW_STEPS = [
  { number: '1', title: 'Published shift batch', description: 'A validated roster with confirmed volunteers is published from Shift Roster.', detail: 'BAT-003 · Day 3 Morning', color: C.indigo },
  { number: '2', title: 'Attendance session opens', description: 'Check-in and check-out windows are created from the batch schedule.', detail: '07:30–14:30 · Gate 2', color: '#2563EB' },
  { number: '3', title: 'Attendance is captured', description: 'Volunteers self check-in, or staff mark present, late, absent, or replaced.', detail: 'QR · Desk · Supervisor', color: '#059669' },
  { number: '4', title: 'Session is closed', description: 'Final attendance and working hours are locked for operational reporting.', detail: 'Hours · No-shows · Notes', color: '#7C3AED' },
]

export function AttendanceFlow() {
  return (
    <Section>
      <PageHeader title="Attendance Flow" subtitle="How a published shift roster becomes a completed attendance record" />
      <Card className="p-6 mb-5">
        <div className="grid grid-cols-4 gap-4">
          {ATTENDANCE_FLOW_STEPS.map((step, index) => <div key={step.number} className="relative min-w-0">
            <div className="flex items-center gap-2"><span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: step.color, color: C.white }}>{step.number}</span>{index < ATTENDANCE_FLOW_STEPS.length - 1 && <span className="h-0.5 flex-1" style={{ backgroundColor: C.border }} />}</div>
            <p className="text-sm font-bold mt-4" style={{ color: C.indigo }}>{step.title}</p><p className="text-xs mt-1 leading-5" style={{ color: C.muted }}>{step.description}</p><p className="text-xs font-semibold mt-3" style={{ color: step.color }}>{step.detail}</p>
          </div>)}
        </div>
      </Card>
      <div className="grid grid-cols-3 gap-5">
        <Card className="col-span-2 p-5"><p className="text-sm font-bold" style={{ color: C.indigo }}>What the Attendance team receives</p><div className="grid grid-cols-3 gap-3 mt-4">{[['Rostered volunteers','Only confirmed volunteers from the published batch'],['Session schedule','Check-in, work, and check-out windows'],['Event-day controls','QR self check-in, desk check-in, and supervisor marking']].map(([title, body]) => <div key={title} className="rounded-lg p-4" style={{ backgroundColor: C.bg }}><p className="text-xs font-bold" style={{ color: C.text }}>{title}</p><p className="text-xs mt-1 leading-5" style={{ color: C.muted }}>{body}</p></div>)}</div></Card>
        <Card className="p-5" style={{ backgroundColor: '#EEF2FF' }}><p className="text-sm font-bold" style={{ color: C.indigo }}>Operating rule</p><p className="text-xs mt-2 leading-5" style={{ color: C.text }}>Attendance can start only after a roster batch is published with at least one attendance session.</p><p className="text-xs font-semibold mt-4" style={{ color: C.indigo }}>Roster decides who works. Attendance records what happened.</p></Card>
      </div>
    </Section>
  )
}

// ─── Attendance Dashboard — with event filter ──────────────────────────────────
const attBarData = [
  { event: 'World Athletics', present: 330, absent: 50, late: 40 },
  { event: 'Swimming Open', present: 140, absent: 20, late: 20 },
  { event: 'Cycling Tour', present: 78, absent: 10, late: 7 },
  { event: 'Kabaddi', present: 48, absent: 5, late: 7 },
]

const REQ_BREAKDOWN: Record<string, { role: string; present: number; absent: number; late: number }[]> = {
  'All Events': [
    { role: 'Marshal', present: 88, absent: 12, late: 10 },
    { role: 'Medical', present: 40, absent: 0, late: 0 },
    { role: 'Logistics', present: 50, absent: 8, late: 7 },
    { role: 'Registration', present: 28, absent: 2, late: 3 },
  ],
  'World Athletics Championship': [
    { role: 'Marshal', present: 68, absent: 8, late: 4 },
    { role: 'Medical', present: 40, absent: 0, late: 0 },
    { role: 'Logistics', present: 50, absent: 5, late: 5 },
    { role: 'Registration', present: 25, absent: 3, late: 2 },
  ],
  'National Swimming Open': [
    { role: 'Marshal', present: 42, absent: 8, late: 5 },
    { role: 'Registration', present: 28, absent: 2, late: 2 },
  ],
  'Regional Cycling Tour': [
    { role: 'Transport', present: 18, absent: 2, late: 0 },
  ],
}

const EVENT_OPTS = ['All Events', 'World Athletics Championship', 'National Swimming Open', 'Regional Cycling Tour']

const activityFeed = [
  { name: 'Arjun Kumar', action: 'Checked in', event: 'World Athletics — Day 3', time: '2 min ago', initials: 'AK' },
  { name: 'Priya Desai', action: 'Checked in', event: 'World Athletics — Day 3', time: '5 min ago', initials: 'PD' },
  { name: 'Rahul Verma', action: 'Marked Late', event: 'Swimming Open', time: '12 min ago', initials: 'RV' },
  { name: 'Sneha Mehta', action: 'Checked out', event: 'World Athletics — Day 3', time: '18 min ago', initials: 'SM' },
]

export function AttendanceDashboard() {
  const [eventFilter, setEventFilter] = useState('All Events')
  const reqBreakdown = REQ_BREAKDOWN[eventFilter] ?? REQ_BREAKDOWN['All Events']

  return (
    <Section>
      <PageHeader
        title="Attendance Dashboard"
        subtitle="Live attendance overview"
        actions={
          <FormControl size="small" sx={{ minWidth: 220 }}>
            <InputLabel id="attendance-event-filter">Event</InputLabel>
            <Select labelId="attendance-event-filter" value={eventFilter} label="Event" onChange={(e) => setEventFilter(e.target.value)}>
              {EVENT_OPTS.map((event) => <MenuItem key={event} value={event}>{event}</MenuItem>)}
            </Select>
          </FormControl>
        }
      />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard label="Total Sessions" value="18" />
        <KpiCard label="Present" value="596" color="#10B981" sub="of 755 scheduled" />
        <KpiCard label="Absent" value="85" color="#EF4444" />
        <KpiCard label="Late Check-ins" value="74" color={C.orange} />
      </div>
      <Card className="p-4 mb-5 flex items-center justify-between" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDE2C1' }}>
        <div><p className="text-sm font-bold" style={{ color: '#92400E' }}>Action needed: 2 live sessions need supervisor attention</p><p className="text-xs mt-1" style={{ color: C.muted }}>Day 3 Morning has 30 pending arrivals; Swimming Open has not opened check-in.</p></div>
        <Button variant="contained" size="small" sx={{ bgcolor: C.indigo, textTransform: 'none' }}>Review sessions</Button>
      </Card>
      <div className="grid grid-cols-3 gap-5 mb-5">
        <Card className="col-span-2 p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Attendance by Event</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={attBarData} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="event" tick={{ fontSize: 9, fill: C.muted }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
              <Bar dataKey="present" fill="#10B981" name="Present" radius={[2, 2, 0, 0]} />
              <Bar dataKey="late" fill={C.orange} name="Late" radius={[2, 2, 0, 0]} />
              <Bar dataKey="absent" fill="#EF4444" name="Absent" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Live Activity</p>
          <div className="space-y-3">
            {activityFeed.map((a) => (
              <div key={a.name + a.time} className="flex items-start gap-2.5 pb-3 border-b last:border-0" style={{ borderColor: C.bg }}>
                <Avatar initials={a.initials} size={28} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold" style={{ color: C.indigo }}>{a.name}</p>
                  <p className="text-xs" style={{ color: C.text }}>{a.action} — {a.event}</p>
                  <p className="text-xs" style={{ color: C.muted }}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Requirement breakdown for selected event */}
      <Card className="p-5">
        <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
          Attendance by Requirement
          <span className="ml-2 text-xs font-normal" style={{ color: C.muted }}>— {eventFilter}</span>
        </p>
        <DataTable
          cols={[
            { key: 'role', label: 'Requirement (Role)' },
            { key: 'present', label: 'Present', render: (v) => <span className="font-bold" style={{ color: '#10B981' }}>{v as number}</span> },
            { key: 'late', label: 'Late', render: (v) => <span className="font-bold" style={{ color: C.orange }}>{v as number}</span> },
            { key: 'absent', label: 'Absent', render: (v) => <span className="font-bold" style={{ color: '#EF4444' }}>{v as number}</span> },
            {
              key: 'rate', label: 'Attendance Rate',
              render: (_, r) => {
                const total = (r.present as number) + (r.absent as number) + (r.late as number)
                const pct = total > 0 ? Math.round(((r.present as number) / total) * 100) : 0
                return (
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 rounded-full" style={{ backgroundColor: C.border, width: 60 }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: pct >= 90 ? '#10B981' : C.orange }} />
                    </div>
                    <span className="text-xs font-bold" style={{ color: C.indigo }}>{pct}%</span>
                  </div>
                )
              },
            },
          ] as ColDef[]}
          rows={reqBreakdown as unknown as Record<string, unknown>[]}
        />
      </Card>
    </Section>
  )
}

// ─── Sessions ─────────────────────────────────────────────────────────────────
const SESSIONS: Record<string, unknown>[] = [
  { id: 'SES-001', batch: 'BAT-001', event: 'World Athletics', day: 'Day 1', shift: 'Morning', date: '15 Aug 2026', window: '07:30–14:30', volunteers: 140, checked: 132, status: 'Closed' },
  { id: 'SES-002', batch: 'BAT-002', event: 'World Athletics', day: 'Day 2', shift: 'Morning', date: '16 Aug 2026', window: '07:30–14:30', volunteers: 140, checked: 128, status: 'Closed' },
  { id: 'SES-003', batch: 'BAT-003', event: 'World Athletics', day: 'Day 3', shift: 'Morning', date: '17 Aug 2026', window: '07:30–14:30', volunteers: 140, checked: 98, status: 'Open' },
  { id: 'SES-004', batch: 'BAT-004', event: 'Swimming Open', day: 'Day 1', shift: 'Afternoon', date: '5 Sep 2026', window: '13:30–20:30', volunteers: 90, checked: 0, status: 'Pending' },
]

export function Sessions() {
  const cols: ColDef[] = [
    { key: 'id', label: 'Session ID', width: '90px' },
    { key: 'event', label: 'Event' },
    { key: 'batch', label: 'Batch' },
    { key: 'day', label: 'Day' },
    { key: 'shift', label: 'Shift' },
    { key: 'date', label: 'Date' },
    { key: 'window', label: 'Attendance Window' },
    { key: 'volunteers', label: 'Scheduled' },
    { key: 'checked', label: 'Checked In' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'toggle', label: 'Actions',
      render: (_, r) => (
        <div className="flex gap-1.5">
          {r.status === 'Open'
            ? <Button size="small" color="error" variant="outlined" sx={{ textTransform: 'none' }}>Close</Button>
            : r.status === 'Pending'
            ? <Button size="small" color="success" variant="contained" sx={{ textTransform: 'none' }}>Open</Button>
            : <Button size="small" variant="text" sx={{ color: C.indigo, textTransform: 'none' }}>View</Button>}
        </div>
      ),
    },
  ]
  return (
    <Section>
      <PageHeader
        title="Sessions"
        subtitle="Attendance sessions by event and shift"
        actions={<PrimaryBtn small>+ Create Session</PrimaryBtn>}
      />
      <FilterBar filters={['All Events', 'All Status', 'Date Range']} />
      <Card className="p-5">
        <DataTable cols={cols} rows={SESSIONS} />
      </Card>
    </Section>
  )
}

// ─── Event + Session Selection step ───────────────────────────────────────────
const ROSTER_SESSIONS = [
  { id: 'SES-001', label: 'Day 1 Morning', date: '15 Aug 2026', status: 'Closed', checked: 132, total: 140 },
  { id: 'SES-002', label: 'Day 2 Morning', date: '16 Aug 2026', status: 'Closed', checked: 128, total: 140 },
  { id: 'SES-003', label: 'Day 3 Morning', date: '17 Aug 2026', status: 'Open', checked: 98, total: 140 },
]

const EVENT_SESSIONS: Record<string, typeof ROSTER_SESSIONS> = {
  'World Athletics Championship': ROSTER_SESSIONS,
  'National Swimming Open': [
    { id: 'SES-004', label: 'Day 1 Afternoon', date: '5 Sep 2026', status: 'Pending', checked: 0, total: 90 },
  ],
}

function EventSessionSelector({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: (event: string, session: string) => React.ReactNode
}) {
  const [event, setEvent] = useState('')
  const [session, setSession] = useState('')
  const events = Object.keys(EVENT_SESSIONS)
  const sessions = event ? EVENT_SESSIONS[event] ?? [] : []

  if (event && session) {
    return (
      <>
        <div className="mb-4">
          <Button size="small" variant="outlined" startIcon={<span>←</span>} onClick={() => setSession('')} sx={{ color: C.indigo, borderColor: C.border, textTransform: 'none' }}>
            {event} / {sessions.find((s) => s.id === session)?.label}
          </Button>
        </div>
        {children(event, session)}
      </>
    )
  }

  return (
    <Section>
      <PageHeader title={title} subtitle={subtitle} />
      {!event ? (
        <>
          <p className="text-xs font-semibold mb-3" style={{ color: C.muted }}>Step 1 — Select Event</p>
          <div className="grid grid-cols-2 gap-4">
            {events.map((ev) => (
              <Card
                key={ev}
                className="p-5 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setEvent(ev)}
              >
                <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{ev}</p>
                <p className="text-xs mt-1" style={{ color: C.orange }}>Select →</p>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-3">
            <Button size="small" variant="outlined" startIcon={<span>←</span>} onClick={() => setEvent('')} sx={{ color: C.indigo, borderColor: C.border, textTransform: 'none' }}>Back to events</Button>
            <span className="text-xs" style={{ color: C.muted }}>/ {event}</span>
          </div>
          <p className="text-xs font-semibold mb-3" style={{ color: C.muted }}>Step 2 — Select Session / Roster</p>
          <div className="grid grid-cols-2 gap-4">
            {sessions.map((ses) => (
              <Card
                key={ses.id}
                className="p-5 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSession(ses.id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{ses.label}</p>
                  <StatusBadge status={ses.status} />
                </div>
                <p className="text-xs mb-2" style={{ color: C.muted }}>{ses.date}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: C.border }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${Math.round((ses.checked / ses.total) * 100)}%`, backgroundColor: C.orange }} />
                  </div>
                  <span className="text-xs" style={{ color: C.muted }}>{ses.checked}/{ses.total}</span>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </Section>
  )
}

// ─── Self Check-in ─────────────────────────────────────────────────────────────
export function SelfCheckIn() {
  return (
    <EventSessionSelector title="Self Check-in" subtitle="Select event and session, then display QR for volunteers">
      {(_event, _session) => (
        <Section>
          <PageHeader title="Self Check-in" subtitle={`${_event} — ${ROSTER_SESSIONS.find((s) => s.id === _session)?.label ?? _session}`} />
          <div className="flex gap-6">
            <Card className="flex-1 p-8 flex flex-col items-center">
              <p className="text-sm font-bold mb-2" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Scan to Check In</p>
              <p className="text-xs mb-6 text-center" style={{ color: C.muted }}>Volunteers scan this QR with the Kridanex mobile app</p>
              {/* QR placeholder */}
              <div
                className="rounded-xl flex items-center justify-center mb-6"
                style={{ width: 200, height: 200, border: `3px solid ${C.indigo}`, backgroundColor: C.bg }}
              >
                <div className="grid grid-cols-7 gap-px p-3" style={{ width: 170, height: 170 }}>
                  {Array.from({ length: 49 }, (_, i) => (
                    <div
                      key={i}
                      className="rounded-sm"
                      style={{ backgroundColor: (i * 7 + i * 3) % 2 === 0 ? C.indigo : C.white, width: '100%', height: '100%' }}
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs mb-1" style={{ color: C.muted }}>Session Code</p>
              <p className="text-xl font-bold mb-6" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif', letterSpacing: '0.3em' }}>KRX-4821</p>
              <div className="flex gap-3">
                <GhostBtn small>↺ Refresh QR</GhostBtn>
                <PrimaryBtn small>↓ Download</PrimaryBtn>
              </div>
            </Card>
            <div className="flex flex-col gap-4" style={{ width: 280 }}>
              <Card className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Live Count</p>
                  <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ backgroundColor: '#D1FAE5', color: '#065F46' }}>● Live</span>
                </div>
                <p className="text-4xl font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>248</p>
                <p className="text-xs mt-1" style={{ color: C.muted }}>of 420 scheduled</p>
                <div className="mt-3 h-2 rounded-full" style={{ backgroundColor: C.border }}>
                  <div className="h-2 rounded-full" style={{ width: '59%', backgroundColor: C.orange }} />
                </div>
                <p className="text-xs mt-1 text-right" style={{ color: C.orange }}>59% checked in</p>
              </Card>
              <Card className="p-5">
                <p className="text-sm font-bold mb-3" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Instructions</p>
                {['Open Kridanex app on your phone', 'Tap "Check In" on the home screen', 'Point camera at the QR code', 'Wait for confirmation message'].map((step, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                    <span className="text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: C.indigo, color: C.white }}>{i + 1}</span>
                    <p className="text-xs" style={{ color: C.text }}>{step}</p>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        </Section>
      )}
    </EventSessionSelector>
  )
}

// ─── Live Check-in / Check-out ─────────────────────────────────────────────────
const recentCheckIns = [
  { initials: 'AK', name: 'Arjun Kumar', id: 'VLN-001', time: '09:42 AM', status: 'Present' },
  { initials: 'PD', name: 'Priya Desai', id: 'VLN-004', time: '09:39 AM', status: 'Present' },
  { initials: 'AS', name: 'Ananya Singh', id: 'VLN-006', time: '09:35 AM', status: 'Late' },
  { initials: 'RV', name: 'Rahul Verma', id: 'VLN-003', time: '09:28 AM', status: 'Present' },
]

function LiveCheckPanel({ title, action, event, session }: { title: string; action: string; event: string; session: string }) {
  const [query, setQuery] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const sessionLabel = ROSTER_SESSIONS.find((s) => s.id === session)?.label ?? session

  return (
    <Section>
      <PageHeader title={title} subtitle={`${event} — ${sessionLabel}`} />
      <div className="grid grid-cols-3 gap-5">
        <Card className="col-span-2 p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Search / Scan Volunteer</p>
          <div className="flex gap-3 mb-4">
            <div className="flex-1 flex items-center gap-2 rounded px-3 py-2.5" style={{ border: `2px solid ${C.indigo}`, backgroundColor: C.bg }}>
              <span>🔍</span>
              <input
                type="text"
                placeholder="Scan QR or type ID / Name…"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setConfirmed(false) }}
                className="bg-transparent outline-none w-full text-sm"
                style={{ color: C.textPrimary }}
              />
            </div>
            <PrimaryBtn onClick={() => query && setConfirmed(true)}>{action}</PrimaryBtn>
          </div>
          {confirmed && (
            <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: '#D1FAE5', border: '2px solid #10B981' }}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold" style={{ backgroundColor: C.indigo, color: C.white }}>AK</div>
                <div>
                  <p className="font-bold text-sm" style={{ color: '#065F46', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Arjun Kumar — VLN-001</p>
                  <p className="text-xs" style={{ color: '#065F46' }}>Marshal · Morning Shift · {event}</p>
                  <p className="text-lg mt-1">✅ {action} Confirmed</p>
                </div>
              </div>
            </div>
          )}
          <p className="text-sm font-bold mb-3" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Recent {action}s</p>
          <div className="space-y-2">
            {recentCheckIns.map((r) => (
              <div key={r.id} className="flex items-center gap-3 p-2.5 rounded-lg" style={{ border: `1px solid ${C.border}` }}>
                <Avatar initials={r.initials} size={32} />
                <div className="flex-1">
                  <p className="text-xs font-semibold" style={{ color: C.indigo }}>{r.name}</p>
                  <p className="text-xs" style={{ color: C.muted }}>{r.id}</p>
                </div>
                <span className="text-xs" style={{ color: C.muted }}>{r.time}</span>
                <StatusBadge status={r.status} />
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Session Stats</p>
          {[
            { label: 'Checked In', value: 248, color: '#10B981' },
            { label: 'Pending', value: 172, color: C.orange },
            { label: 'Late', value: 22, color: '#EF4444' },
          ].map((s) => (
            <div key={s.label} className="flex justify-between items-center py-3 border-b last:border-0" style={{ borderColor: C.bg }}>
              <span className="text-xs" style={{ color: C.text }}>{s.label}</span>
              <span className="text-xl font-bold" style={{ color: s.color, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{s.value}</span>
            </div>
          ))}
          <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: C.bg }}>
            <p className="text-xs" style={{ color: C.muted }}>Session opened at</p>
            <p className="text-sm font-bold" style={{ color: C.indigo }}>08:00 AM · {sessionLabel}</p>
          </div>
        </Card>
      </div>
    </Section>
  )
}

export function LiveCheckIn() {
  return (
    <EventSessionSelector title="Live Check-in" subtitle="Select event and session to begin check-in">
      {(event, session) => <LiveCheckPanel title="Live Check-in" action="Check In" event={event} session={session} />}
    </EventSessionSelector>
  )
}

export function LiveCheckOut() {
  return (
    <EventSessionSelector title="Live Check-out" subtitle="Select event and session to begin check-out">
      {(event, session) => <LiveCheckPanel title="Live Check-out" action="Check Out" event={event} session={session} />}
    </EventSessionSelector>
  )
}

// ─── Supervisor Marking ────────────────────────────────────────────────────────
const MARKING_ROWS: Record<string, unknown>[] = [
  { initials: 'AK', name: 'Arjun Kumar', id: 'VLN-001', shift: 'Morning', status: 'Present', notes: '' },
  { initials: 'SM', name: 'Sneha Mehta', id: 'VLN-002', shift: 'Morning', status: 'Absent', notes: 'Did not show up' },
  { initials: 'RV', name: 'Rahul Verma', id: 'VLN-003', shift: 'Morning', status: 'Late', notes: 'Arrived 40 min late' },
  { initials: 'PD', name: 'Priya Desai', id: 'VLN-004', shift: 'Morning', status: 'Present', notes: '' },
  { initials: 'NK', name: 'Nikhil Kulkarni', id: 'VLN-005', shift: 'Morning', status: 'Present', notes: '' },
]

export function SupervisorMarking() {
  const [rows, setRows] = useState(MARKING_ROWS)
  const update = (i: number, key: string, val: string) =>
    setRows((prev) => prev.map((r, idx) => idx === i ? { ...r, [key]: val } : r))

  return (
    <Section>
      <PageHeader title="Supervisor Marking" subtitle="Mark attendance for your assigned volunteers" />
      <Card className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr style={{ borderBottom: `2px solid ${C.border}` }}>
                {['Volunteer', 'Shift', 'Status', 'Notes'].map((h) => (
                  <th key={h} className="pb-2 pr-4 font-bold uppercase tracking-wide" style={{ color: C.muted, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.id as string} style={{ backgroundColor: i % 2 === 1 ? C.bg : C.white, borderBottom: `1px solid ${C.border}` }}>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <Avatar initials={row.initials as string} size={28} />
                      <div>
                        <p className="font-semibold" style={{ color: C.indigo }}>{row.name as string}</p>
                        <p style={{ color: C.muted }}>{row.id as string}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4" style={{ color: C.text }}>{row.shift as string}</td>
                  <td className="py-3 pr-4">
                    <select
                      value={row.status as string}
                      onChange={(e) => update(i, 'status', e.target.value)}
                      className="text-xs rounded px-2.5 py-1.5 outline-none"
                      style={{ border: `1px solid ${C.border}`, color: C.text }}
                    >
                      <option>Present</option>
                      <option>Absent</option>
                      <option>Late</option>
                    </select>
                  </td>
                  <td className="py-3">
                    <input
                      type="text"
                      value={row.notes as string}
                      onChange={(e) => update(i, 'notes', e.target.value)}
                      placeholder="Optional notes…"
                      className="w-full text-xs rounded px-2.5 py-1.5 outline-none"
                      style={{ border: `1px solid ${C.border}` }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between mt-5 pt-4" style={{ borderTop: `1px solid ${C.border}` }}>
          <GhostBtn small>Select All Present</GhostBtn>
          <AccentBtn>Submit Attendance</AccentBtn>
        </div>
      </Card>
    </Section>
  )
}

// ─── Attendance List ───────────────────────────────────────────────────────────
const ATT_LIST: Record<string, unknown>[] = [
  { initials: 'AK', name: 'Arjun Kumar', id: 'VLN-001', event: 'World Athletics', session: 'Day 3 AM', checkIn: '08:02', checkOut: '14:05', status: 'Present' },
  { initials: 'SM', name: 'Sneha Mehta', id: 'VLN-002', event: 'World Athletics', session: 'Day 3 AM', checkIn: '—', checkOut: '—', status: 'Absent' },
  { initials: 'RV', name: 'Rahul Verma', id: 'VLN-003', event: 'Swimming Open', session: 'Day 1 PM', checkIn: '14:38', checkOut: '21:00', status: 'Late' },
  { initials: 'PD', name: 'Priya Desai', id: 'VLN-004', event: 'World Athletics', session: 'Day 3 AM', checkIn: '07:55', checkOut: '14:10', status: 'Present' },
  { initials: 'NK', name: 'Nikhil Kulkarni', id: 'VLN-005', event: 'Basketball', session: 'Day 1 AM', checkIn: '—', checkOut: '—', status: 'Absent' },
  { initials: 'AS', name: 'Ananya Singh', id: 'VLN-006', event: 'World Athletics', session: 'Day 3 AM', checkIn: '08:10', checkOut: '14:00', status: 'Present' },
]

export function AttendanceList() {
  const [page, setPage] = useState(1)
  const cols: ColDef[] = [
    {
      key: 'name', label: 'Volunteer',
      render: (_, r) => (
        <div className="flex items-center gap-2">
          <Avatar initials={r.initials as string} size={28} />
          <div>
            <p className="text-xs font-semibold" style={{ color: C.indigo }}>{r.name as string}</p>
            <p className="text-xs" style={{ color: C.muted }}>{r.id as string}</p>
          </div>
        </div>
      ),
    },
    { key: 'event', label: 'Event' },
    { key: 'session', label: 'Session' },
    { key: 'checkIn', label: 'Check-in' },
    { key: 'checkOut', label: 'Check-out' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
  ]
  return (
    <Section>
      <PageHeader
        title="Attendance List"
        subtitle="Full attendance records"
        actions={<GhostBtn small>↓ Export</GhostBtn>}
      />
      <FilterBar filters={['All Events', 'All Sessions', 'All Status', 'Date Range']} />
      <Card className="p-5">
        <DataTable cols={cols} rows={ATT_LIST} />
        <Pagination total={ATT_LIST.length} page={page} perPage={5} onPage={setPage} />
      </Card>
    </Section>
  )
}

// ─── Attendance Reports ────────────────────────────────────────────────────────
const trendData = [
  { date: 'Day 1', rate: 92 }, { date: 'Day 2', rate: 88 }, { date: 'Day 3', rate: 79 },
  { date: 'Day 4', rate: 85 }, { date: 'Day 5', rate: 91 }, { date: 'Day 6', rate: 87 },
]

export function AttendanceReports() {
  return (
    <Section>
      <PageHeader
        title="Attendance Reports"
        subtitle="Analytics and trends"
        actions={
          <>
            <GhostBtn small>↓ CSV</GhostBtn>
            <GhostBtn small>↓ PDF</GhostBtn>
          </>
        }
      />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard label="Overall Rate" value="78.9%" color="#10B981" />
        <KpiCard label="Present" value="596" />
        <KpiCard label="Absent" value="85" color="#EF4444" />
        <KpiCard label="Late" value="74" color={C.orange} />
      </div>
      <div className="grid grid-cols-2 gap-5 mb-5">
        <Card className="p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Attendance Rate Trend</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: C.muted }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted }} domain={[60, 100]} />
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ fontSize: 11, borderRadius: 6 }} />
              <Line type="monotone" dataKey="rate" stroke={C.indigo} strokeWidth={2} dot={{ fill: C.orange, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Status Breakdown by Event</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={attBarData} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="event" tick={{ fontSize: 9, fill: C.muted }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
              <Bar dataKey="present" fill="#10B981" name="Present" radius={[2, 2, 0, 0]} />
              <Bar dataKey="late" fill={C.orange} name="Late" radius={[2, 2, 0, 0]} />
              <Bar dataKey="absent" fill="#EF4444" name="Absent" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Card className="p-5">
        <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Session Breakdown</p>
        <DataTable
          cols={[
            { key: 'session', label: 'Session' },
            { key: 'event', label: 'Event' },
            { key: 'scheduled', label: 'Scheduled' },
            { key: 'present', label: 'Present' },
            { key: 'absent', label: 'Absent' },
            { key: 'rate', label: 'Rate', render: (v) => <span className="font-bold" style={{ color: C.orange }}>{v as string}</span> },
          ]}
          rows={[
            { session: 'Day 3 AM', event: 'World Athletics', scheduled: 140, present: 110, absent: 30, rate: '78.5%' },
            { session: 'Day 1 PM', event: 'Swimming Open', scheduled: 90, present: 85, absent: 5, rate: '94.4%' },
            { session: 'Day 1 AM', event: 'Basketball', scheduled: 60, present: 45, absent: 15, rate: '75%' },
          ]}
        />
      </Card>
    </Section>
  )
}
