import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import {
  Trophy, Waves, Bike, Target, Shield, Activity, Calendar, MapPin, Users, Search, Eye, Edit3, X, Sparkles
} from 'lucide-react'
import {
  Card, StatusBadge, PageHeader, PrimaryBtn, AccentBtn, GhostBtn,
  FilterBar, KpiCard, DataTable, Pagination, Stepper, FormField,
  FormSection, Section, C, ColDef,
} from '../components/shared'

// Helper for crisp vector Lucide icons for sports
function renderSportIcon(eventName: string) {
  const name = eventName.toLowerCase()
  if (name.includes('athletic') || name.includes('run')) {
    return (
      <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shadow-2xs">
        <Trophy className="w-5 h-5" />
      </div>
    )
  }
  if (name.includes('swim')) {
    return (
      <div className="w-9 h-9 rounded-lg bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700 shadow-2xs">
        <Waves className="w-5 h-5" />
      </div>
    )
  }
  if (name.includes('cycl')) {
    return (
      <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-700 shadow-2xs">
        <Bike className="w-5 h-5" />
      </div>
    )
  }
  if (name.includes('basket')) {
    return (
      <div className="w-9 h-9 rounded-lg bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-700 shadow-2xs">
        <Target className="w-5 h-5" />
      </div>
    )
  }
  if (name.includes('kabad')) {
    return (
      <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-700 shadow-2xs">
        <Shield className="w-5 h-5" />
      </div>
    )
  }
  if (name.includes('badminton')) {
    return (
      <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
        <Activity className="w-5 h-5" />
      </div>
    )
  }
  return (
    <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 shadow-2xs">
      <Sparkles className="w-5 h-5" />
    </div>
  )
}

const EVENTS: Record<string, unknown>[] = [
  { id: 'EVT-001', name: 'World Athletics Championship', sport: 'Athletics', date: '15–20 Aug 2026', venue: 'Narendra Modi Stadium', city: 'Ahmedabad', state: 'Gujarat', organizer: 'Athletics Federation of India', type: 'National', status: 'Live', volunteers: 420 },
  { id: 'EVT-002', name: 'National Swimming Open', sport: 'Swimming', date: '5–8 Sep 2026', venue: 'Nehru Pool Complex', city: 'Delhi', state: 'Delhi', organizer: 'Swimming Federation', type: 'National', status: 'Open', volunteers: 180 },
  { id: 'EVT-003', name: 'Regional Cycling Tour', sport: 'Cycling', date: '12 Sep 2026', venue: 'Marine Drive Circuit', city: 'Mumbai', state: 'Maharashtra', organizer: 'Cycling India', type: 'State', status: 'Published', volunteers: 95 },
  { id: 'EVT-004', name: 'Youth Basketball League', sport: 'Basketball', date: '1–10 Oct 2026', venue: 'NSCI Dome', city: 'Mumbai', state: 'Maharashtra', organizer: 'Basketball Federation', type: 'National', status: 'Draft', volunteers: 0 },
  { id: 'EVT-005', name: 'State Kabaddi Tournament', sport: 'Kabaddi', date: '20–22 Oct 2026', venue: 'Shivaji Stadium', city: 'Delhi', state: 'Delhi', organizer: 'Kabaddi Union', type: 'State', status: 'Upcoming', volunteers: 60 },
  { id: 'EVT-006', name: 'National Badminton Open', sport: 'Badminton', date: '5 Nov 2026', venue: 'Siri Fort', city: 'Delhi', state: 'Delhi', organizer: 'Badminton Association', type: 'National', status: 'Draft', volunteers: 0 },
]

const STATUS_OPTS = ['All Status', 'Live', 'Open', 'Published', 'Upcoming', 'Draft']

// ─── Event Detail Panel ────────────────────────────────────────────────────────
function EventDetailPanel({ event, onClose }: { event: Record<string, unknown>; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" onClick={onClose} />
      <div
        className="relative z-10 flex flex-col bg-white h-full overflow-y-auto"
        style={{ width: 420, boxShadow: '-4px 0 24px rgba(0,0,0,0.12)' }}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b" style={{ backgroundColor: C.indigo, borderColor: C.border }}>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                {renderSportIcon(event.name as string)}
                <div>
                  <p className="text-white font-bold text-sm" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{event.name as string}</p>
                  <p className="text-xs text-white/60 font-mono mt-0.5">{event.id as string}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <StatusBadge status={event.status as string} />
              <button onClick={onClose} className="text-white opacity-60 hover:opacity-100 text-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 p-5 space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: C.muted }}>Event Details</p>
            <div className="space-y-2">
              {[
                ['Event Type', event.type], ['Organizer', event.organizer],
                ['Date(s)', event.date], ['Venue', event.venue],
                ['City', event.city], ['State', event.state],
              ].map(([k, v]) => (
                <div key={k as string} className="flex justify-between py-1.5 border-b" style={{ borderColor: C.bg }}>
                  <span className="text-xs" style={{ color: C.muted }}>{k as string}</span>
                  <span className="text-xs font-semibold" style={{ color: C.textPrimary }}>{v as string}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg flex items-center justify-between" style={{ backgroundColor: C.bg }}>
            <div>
              <p className="text-xs" style={{ color: C.muted }}>Volunteers Enrolled</p>
              <p className="text-2xl font-bold mt-0.5" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{event.volunteers as number}</p>
            </div>
            <Users className="w-8 h-8 text-indigo-300" />
          </div>

          {/* Requirement summary */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: C.muted }}>Requirement Summary</p>
            {[
              { role: 'Marshal', required: 120, assigned: 98 },
              { role: 'Medical', required: 40, assigned: 40 },
              { role: 'Logistics', required: 80, assigned: 55 },
            ].map((r) => {
              const pct = Math.round((r.assigned / r.required) * 100)
              return (
                <div key={r.role} className="mb-3">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold" style={{ color: C.indigo }}>{r.role}</span>
                    <span className="text-xs" style={{ color: C.muted }}>{r.assigned}/{r.required}</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ backgroundColor: C.border }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: pct === 100 ? '#10B981' : C.orange }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="px-5 py-4 border-t flex gap-2" style={{ borderColor: C.border }}>
          <PrimaryBtn>Edit Event</PrimaryBtn>
          <GhostBtn onClick={onClose}>Close</GhostBtn>
        </div>
      </div>
    </div>
  )
}

// ─── Event List ───────────────────────────────────────────────────────────────
export function EventList() {
  const [status, setStatus] = useState('All Status')
  const [search, setSearch] = useState('')
  const [detail, setDetail] = useState<Record<string, unknown> | null>(null)
  const [page, setPage] = useState(1)

  const filtered = EVENTS.filter((ev) => {
    const matchStatus = status === 'All Status' || ev.status === status
    const q = search.toLowerCase()
    const matchSearch = !q || (ev.name as string).toLowerCase().includes(q) || (ev.id as string).toLowerCase().includes(q)
    return matchStatus && matchSearch
  })

  const tableCols: ColDef[] = [
    { key: 'id', label: 'ID', width: '90px' },
    {
      key: 'name', label: 'Event',
      render: (_, r) => (
        <div className="flex items-center gap-2.5">
          {renderSportIcon(r.name as string)}
          <span className="text-xs font-semibold" style={{ color: C.indigo }}>{r.name as string}</span>
        </div>
      ),
    },
    { key: 'date', label: 'Date(s)' },
    { key: 'venue', label: 'Venue' },
    { key: 'volunteers', label: 'Volunteers' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: (_, r) => (
        <Button
          size="small"
          variant="contained"
          disableElevation
          onClick={() => setDetail(r)}
          sx={{
            fontSize: '11px',
            textTransform: 'none',
            fontWeight: 600,
            backgroundColor: C.indigo,
            color: '#FFFFFF',
            px: 1.5,
            py: 0.4,
            minWidth: '52px',
            height: '26px',
            '&:hover': { backgroundColor: '#141038' }
          }}
        >
          View
        </Button>
      ),
    },
  ]

  return (
    <Section>
      <PageHeader
        title="Event List"
        subtitle={`${filtered.length} active event schedules`}
        actions={<AccentBtn small>+ Add Event</AccentBtn>}
      />

      {/* Status filter + search only */}
      <div className="flex items-center gap-3 mb-5">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="text-xs rounded px-3 py-2 border outline-none"
          style={{ borderColor: C.border, color: C.text, backgroundColor: C.white }}
        >
          {STATUS_OPTS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <div
          className="flex-1 flex items-center gap-2 rounded px-3 py-2"
          style={{ border: `1px solid ${C.border}`, backgroundColor: C.white }}
        >
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by event name or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none w-full text-xs"
            style={{ color: C.textPrimary }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {filtered.map((ev) => (
          <Card
            key={ev.id as string}
            className="p-5 hover:shadow-md transition-all cursor-pointer border"
            onClick={() => setDetail(ev)}
          >
            <div className="flex justify-between items-start mb-3">
              {renderSportIcon(ev.name as string)}
              <StatusBadge status={ev.status as string} />
            </div>
            <p className="text-sm font-bold mb-1" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{ev.name as string}</p>

            <div className="space-y-1 my-3">
              <p className="text-xs flex items-center gap-1.5 text-gray-500">
                <Calendar className="w-3.5 h-3.5 text-indigo-700" />
                <span>{ev.date as string}</span>
              </p>
              <p className="text-xs flex items-center gap-1.5 text-gray-500">
                <MapPin className="w-3.5 h-3.5 text-indigo-700" />
                <span>{ev.venue as string}</span>
              </p>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
              <span className="text-xs flex items-center gap-1 text-gray-600 font-medium">
                <Users className="w-3.5 h-3.5 text-gray-400" />
                <span>{ev.volunteers as number} volunteers</span>
              </span>
              <Button
                size="small"
                variant="contained"
                disableElevation
                onClick={(e) => { e.stopPropagation(); setDetail(ev) }}
                sx={{
                  fontSize: '11px',
                  textTransform: 'none',
                  fontWeight: 600,
                  backgroundColor: C.indigo,
                  color: '#FFFFFF',
                  px: 1.5,
                  py: 0.4,
                  minWidth: '52px',
                  height: '26px',
                  '&:hover': { backgroundColor: '#141038' }
                }}
              >
                View
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Table fallback for many results */}
      {filtered.length === 0 && (
        <Card className="p-5">
          <DataTable cols={tableCols} rows={[]} />
          <Pagination total={filtered.length} page={page} perPage={6} onPage={setPage} />
        </Card>
      )}

      {detail && <EventDetailPanel event={detail} onClose={() => setDetail(null)} />}
    </Section>
  )
}

// ─── Add Event (3 steps: Basic Info, Date & Venue, Review) ────────────────────
const EVENT_STEPS = ['Basic Info', 'Date & Venue', 'Review']

export function AddEvent() {
  const [step, setStep] = useState(0)

  const stepContent = [
    <FormSection title="Basic Event Information" key="0">
      <FormField label="Event Name" placeholder="Enter event name" required />
      <FormField label="Sport / Category" type="select" required />
      <FormField label="Event Type" type="select" />
      <FormField label="Organizing Body" placeholder="Organizer name" />
      <div className="col-span-2"><FormField label="Description" type="textarea" placeholder="Event description…" /></div>
    </FormSection>,

    <FormSection title="Date & Venue" key="1">
      <FormField label="Start Date" type="date" required />
      <FormField label="End Date" type="date" required />
      <FormField label="Venue Name" placeholder="Stadium / venue name" required />
      <FormField label="City" type="select" />
      <FormField label="State" type="select" />
      <FormField label="Country" type="select" />
      <div className="col-span-2"><FormField label="Full Address" type="textarea" placeholder="Complete venue address…" /></div>
    </FormSection>,

    <div key="2">
      <h3 className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Review & Publish</h3>
      <div className="grid grid-cols-2 gap-4">
        {[
          { section: 'Basic Info', fields: [['Name', 'World Athletics Championship'], ['Sport', 'Athletics'], ['Type', 'National'], ['Organizer', 'Athletics Federation of India']] },
          { section: 'Date & Venue', fields: [['Start', '15 Aug 2026'], ['End', '20 Aug 2026'], ['Venue', 'Narendra Modi Stadium'], ['City', 'Ahmedabad'], ['State', 'Gujarat']] },
        ].map(({ section, fields }) => (
          <Card key={section} className="p-4" style={{ border: `1px solid ${C.border}` }}>
            <p className="text-xs font-bold mb-3" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{section}</p>
            {fields.map(([k, v]) => (
              <div key={k} className="flex justify-between py-1.5 border-b last:border-0" style={{ borderColor: C.bg }}>
                <span className="text-xs" style={{ color: C.muted }}>{k}</span>
                <span className="text-xs font-semibold" style={{ color: C.textPrimary }}>{v}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </div>,
  ]

  return (
    <Section>
      <PageHeader title="Add Event" subtitle="Create a new sporting event" />
      <Card className="p-6">
        <Stepper steps={EVENT_STEPS} current={step} />
        <div className="min-h-64">{stepContent[step]}</div>
        <div className="flex justify-between mt-8 pt-5" style={{ borderTop: `1px solid ${C.border}` }}>
          <div className="flex gap-2">
            <GhostBtn onClick={() => setStep(Math.max(0, step - 1))}>← Back</GhostBtn>
            <GhostBtn small>Save Draft</GhostBtn>
          </div>
          {step < EVENT_STEPS.length - 1
            ? <PrimaryBtn onClick={() => setStep(step + 1)}>Next →</PrimaryBtn>
            : <AccentBtn>Publish Event</AccentBtn>
          }
        </div>
      </Card>
    </Section>
  )
}

// ─── Event Calendar ────────────────────────────────────────────────────────────
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_EVENTS: Record<number, { name: string; type: string; color: string; venue: string; volunteers: number }[]> = {
  11: [{ name: 'World Athletics Championship', type: 'Athletics', color: '#1E194D', venue: 'Narendra Modi Stadium', volunteers: 420 }],
  12: [{ name: 'World Athletics Championship', type: 'Athletics', color: '#1E194D', venue: 'Narendra Modi Stadium', volunteers: 420 }],
  15: [{ name: 'Regional Cycling Tour', type: 'Cycling', color: '#F59B3A', venue: 'Marine Drive Circuit', volunteers: 95 }],
  18: [{ name: 'National Swimming Open', type: 'Swimming', color: '#0284C7', venue: 'Nehru Pool Complex', volunteers: 180 }],
  22: [{ name: 'State Kabaddi Tournament', type: 'Kabaddi', color: '#E11D48', venue: 'Shivaji Stadium', volunteers: 60 }],
  25: [{ name: 'Youth Basketball League', type: 'Basketball', color: '#7C3AED', venue: 'NSCI Dome', volunteers: 140 }],
}

export function EventCalendar() {
  const [currentMonth, setCurrentMonth] = useState('August 2026')
  const [selectedDay, setSelectedDay] = useState<number>(11) // Today is 11 Aug
  const todayDay = 11

  const firstDay = 6 // Sat start for Aug 2026
  const daysInMonth = 31
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) => (i < firstDay ? null : i - firstDay + 1))

  const selectedEvents = MONTH_EVENTS[selectedDay] || []

  return (
    <Section>
      <PageHeader
        title="Event Calendar"
        subtitle={currentMonth}
        actions={
          <div className="flex items-center gap-2">
            {/* TODAY BUTTON */}
            <Button
              size="small"
              variant="contained"
              disableElevation
              onClick={() => setSelectedDay(todayDay)}
              sx={{
                fontSize: '11px',
                textTransform: 'none',
                fontWeight: 700,
                backgroundColor: C.indigo,
                color: '#fff',
                px: 2,
                py: 0.6,
                borderRadius: '6px',
                '&:hover': { backgroundColor: '#141038' }
              }}
            >
              Today (11 Aug)
            </Button>
          </div>
        }
      />

      <div className="flex gap-5">
        {/* Main Grid Calendar */}
        <Card className="flex-1 p-5 border">
          {/* Calendar Month Header Bar */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b">
            <h3 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-700" />
              <span>{currentMonth}</span>
            </h3>
            <div className="flex items-center gap-1">
              <Button size="small" variant="outlined" sx={{ minWidth: 32, px: 1, py: 0.2, fontSize: '11px' }}>‹ Prev</Button>
              <Button size="small" variant="outlined" sx={{ minWidth: 32, px: 1, py: 0.2, fontSize: '11px' }}>Next ›</Button>
            </div>
          </div>

          {/* Week Days Header */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map((d) => (
              <div key={d} className="text-center text-xs font-bold py-1.5 uppercase text-gray-400">
                {d}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1.5">
            {cells.map((day, i) => {
              const isToday = day === todayDay
              const isSelected = day === selectedDay
              const dayEvts = day ? MONTH_EVENTS[day] || [] : []

              return (
                <div
                  key={i}
                  onClick={() => day && setSelectedDay(day)}
                  className={`rounded-xl p-2 cursor-pointer transition-all border min-h-[72px] flex flex-col justify-between ${
                    !day
                      ? 'bg-transparent border-transparent'
                      : isSelected
                      ? 'bg-indigo-50/90 border-indigo-600 ring-2 ring-indigo-500/20 shadow-xs'
                      : isToday
                      ? 'bg-amber-50/60 border-amber-400'
                      : 'bg-white border-gray-100 hover:border-gray-300 hover:bg-gray-50/60'
                  }`}
                >
                  {day && (
                    <>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                            isToday
                              ? 'bg-amber-500 text-white shadow-xs'
                              : isSelected
                              ? 'bg-indigo-900 text-white'
                              : 'text-gray-700'
                          }`}
                        >
                          {day}
                        </span>
                        {isToday && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 uppercase tracking-tighter">
                            Today
                          </span>
                        )}
                      </div>

                      <div className="space-y-1 mt-1">
                        {dayEvts.map((ev) => (
                          <div
                            key={ev.name}
                            className="rounded px-1.5 py-0.5 text-[10px] font-semibold text-white truncate shadow-2xs flex items-center gap-1"
                            style={{ backgroundColor: ev.color }}
                            title={ev.name}
                          >
                            <span>•</span>
                            <span className="truncate">{ev.name}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </Card>

        {/* Side Info Panel for Selected Day */}
        <div style={{ width: 280 }} className="flex flex-col gap-4">
          <Card className="p-4 border">
            <div className="flex items-center justify-between mb-3 border-b pb-2">
              <p className="text-xs font-bold text-indigo-950 uppercase tracking-wide flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-700" />
                <span>Aug {selectedDay}, 2026 Schedule</span>
              </p>
              {selectedDay === todayDay && (
                <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                  Today
                </span>
              )}
            </div>

            {selectedEvents.length > 0 ? (
              <div className="space-y-3">
                {selectedEvents.map((ev, idx) => (
                  <div key={idx} className="p-3 rounded-lg border bg-gray-50/50 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-950">{ev.name}</span>
                      <Chip label={ev.type} size="small" variant="outlined" sx={{ fontSize: '10px', height: '20px' }} />
                    </div>
                    <div className="space-y-1 text-[11px] text-gray-500">
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-indigo-700 shrink-0" />
                        <span>{ev.venue}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Users className="w-3 h-3 text-indigo-700 shrink-0" />
                        <span>{ev.volunteers} volunteers assigned</span>
                      </p>
                    </div>
                    <Button
                      size="small"
                      variant="contained"
                      disableElevation
                      fullWidth
                      sx={{ mt: 1, fontSize: '11px', textTransform: 'none', backgroundColor: C.indigo }}
                    >
                      View Event Details
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center border border-dashed rounded-lg bg-gray-50/50 text-gray-400">
                <Calendar className="w-8 h-8 mx-auto mb-1 opacity-50" />
                <p className="text-xs">No events scheduled for Aug {selectedDay}.</p>
                <button
                  onClick={() => setSelectedDay(todayDay)}
                  className="mt-2 text-xs text-indigo-700 font-semibold underline cursor-pointer"
                >
                  Go to Today (11 Aug)
                </button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </Section>
  )
}

// ─── Event Advanced Search ─────────────────────────────────────────────────────
export function EventAdvancedSearch() {
  const [searched, setSearched] = useState(false)
  return (
    <Section>
      <PageHeader title="Advanced Search — Events" subtitle="Multi-criteria event lookup" />
      <Card className="p-5 mb-5">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <FormField label="Event Name" placeholder="Search by name" />
          <FormField label="Event ID" placeholder="EVT-XXX" />
          <FormField label="Sport" type="select" />
          <FormField label="Status" type="select" />
          <FormField label="Venue City" type="select" />
          <FormField label="Organizer" placeholder="Organizing body" />
          <FormField label="Date From" type="date" />
          <FormField label="Date To" type="date" />
          <FormField label="Min Volunteers" type="number" placeholder="0" />
        </div>
        <div className="flex justify-end gap-3">
          <GhostBtn>Reset</GhostBtn>
          <PrimaryBtn onClick={() => setSearched(true)}>Search</PrimaryBtn>
        </div>
      </Card>
      {searched && (
        <Card className="p-5">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm font-semibold" style={{ color: C.indigo }}>{EVENTS.length} events found</p>
            <GhostBtn small>↓ Export</GhostBtn>
          </div>
          <DataTable
            cols={[
              { key: 'id', label: 'ID', width: '90px' },
              {
                key: 'name', label: 'Event',
                render: (_, r) => (
                  <div className="flex items-center gap-2.5">
                    {renderSportIcon(r.name as string)}
                    <span className="text-xs font-semibold" style={{ color: C.indigo }}>{r.name as string}</span>
                  </div>
                ),
              },
              { key: 'date', label: 'Date(s)' },
              { key: 'venue', label: 'Venue' },
              { key: 'volunteers', label: 'Volunteers' },
              { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
            ]}
            rows={EVENTS}
          />
        </Card>
      )}
    </Section>
  )
}

// ─── Event Reports ─────────────────────────────────────────────────────────────
const reportData = [
  { event: 'World Athletics', registered: 420, verified: 380, approved: 350, attended: 330 },
  { event: 'Swimming Open', registered: 180, verified: 160, approved: 145, attended: 140 },
  { event: 'Cycling Tour', registered: 95, verified: 88, approved: 80, attended: 78 },
  { event: 'Basketball', registered: 0, verified: 0, approved: 0, attended: 0 },
  { event: 'Kabaddi', registered: 60, verified: 55, approved: 50, attended: 48 },
]

export function EventReports() {
  return (
    <Section>
      <PageHeader
        title="Event Reports"
        subtitle="Volunteer pipeline by event"
        actions={
          <>
            <GhostBtn small>↓ CSV</GhostBtn>
            <GhostBtn small>↓ PDF</GhostBtn>
          </>
        }
      />
      <FilterBar filters={['All Events', 'Date Range', 'Status']} />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard label="Total Events" value={EVENTS.length} />
        <KpiCard label="Active Volunteers" value="755" color="#10B981" />
        <KpiCard label="Avg Fill Rate" value="84%" color={C.orange} />
        <KpiCard label="Events Completed" value={1} />
      </div>
      <Card className="p-5 mb-5">
        <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Volunteer Pipeline by Event</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={reportData} barSize={12}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="event" tick={{ fontSize: 10, fill: C.muted }} />
            <YAxis tick={{ fontSize: 10, fill: C.muted }} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
            <Bar dataKey="registered" fill={C.indigo} name="Registered" radius={[2, 2, 0, 0]} />
            <Bar dataKey="approved" fill={C.orange} name="Approved" radius={[2, 2, 0, 0]} />
            <Bar dataKey="attended" fill="#10B981" name="Attended" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card className="p-5">
        <DataTable
          cols={[
            { key: 'event', label: 'Event' },
            { key: 'registered', label: 'Registered' },
            { key: 'verified', label: 'Verified' },
            { key: 'approved', label: 'Approved' },
            { key: 'attended', label: 'Attended' },
            {
              key: 'fill', label: 'Fill Rate',
              render: (_, r) => {
                const pct = r.registered ? Math.round(((r.attended as number) / (r.registered as number)) * 100) : 0
                return (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: C.border, width: 60 }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: C.orange }} />
                    </div>
                    <span className="text-xs font-semibold" style={{ color: C.indigo }}>{pct}%</span>
                  </div>
                )
              },
            },
          ]}
          rows={reportData as unknown as Record<string, unknown>[]}
        />
      </Card>
    </Section>
  )
}
