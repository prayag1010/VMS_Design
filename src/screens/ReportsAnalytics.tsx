import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  LineChart, Line,
} from 'recharts'
import {
  Card, PageHeader, GhostBtn, FilterBar, KpiCard, DataTable, Section, C,
} from '../components/shared'

const attData = [
  { event: 'World Athletics', registered: 420, attended: 330, absent: 50, late: 40 },
  { event: 'Swimming Open', registered: 180, attended: 140, absent: 20, late: 20 },
  { event: 'Cycling Tour', registered: 95, attended: 78, absent: 10, late: 7 },
  { event: 'Basketball', registered: 60, attended: 48, absent: 5, late: 7 },
  { event: 'Kabaddi', registered: 45, attended: 38, absent: 4, late: 3 },
]

const trendData = [
  { date: 'Jun W1', rate: 88 }, { date: 'Jun W2', rate: 85 }, { date: 'Jun W3', rate: 91 },
  { date: 'Jun W4', rate: 83 }, { date: 'Jul W1', rate: 79 }, { date: 'Jul W2', rate: 87 },
  { date: 'Jul W3', rate: 82 },
]

export function ReportsAnalytics() {
  return (
    <Section>
      <PageHeader
        title="Event-wise Volunteer Attendance"
        subtitle="Cross-event attendance analytics"
        actions={
          <>
            <GhostBtn small>↓ CSV</GhostBtn>
            <GhostBtn small>↓ PDF</GhostBtn>
          </>
        }
      />
      <FilterBar filters={['All Events', 'Date Range', 'Role', 'Status']} onExport />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard label="Total Registered" value="800" />
        <KpiCard label="Total Attended" value="634" color="#10B981" sub="79.3% overall rate" />
        <KpiCard label="Total Absent" value="89" color="#EF4444" />
        <KpiCard label="Late Arrivals" value="77" color={C.orange} />
      </div>
      <div className="grid grid-cols-2 gap-5 mb-5">
        <Card className="p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Attendance by Event</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={attData} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="event" tick={{ fontSize: 9, fill: C.muted }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
              <Bar dataKey="attended" fill={C.indigo} name="Attended" radius={[2, 2, 0, 0]} />
              <Bar dataKey="late" fill={C.orange} name="Late" radius={[2, 2, 0, 0]} />
              <Bar dataKey="absent" fill="#EF4444" name="Absent" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Weekly Attendance Rate Trend</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: C.muted }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted }} domain={[70, 100]} />
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ fontSize: 11, borderRadius: 6 }} />
              <Line type="monotone" dataKey="rate" stroke={C.indigo} strokeWidth={2} dot={{ fill: C.orange, r: 4 }} name="Rate" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Card className="p-5">
        <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Event-wise Breakdown Table</p>
        <DataTable
          cols={[
            { key: 'event', label: 'Event' },
            { key: 'registered', label: 'Registered' },
            { key: 'attended', label: 'Attended' },
            { key: 'absent', label: 'Absent' },
            { key: 'late', label: 'Late' },
            {
              key: 'rate', label: 'Attendance Rate',
              render: (_, r) => {
                const pct = Math.round(((r.attended as number) / (r.registered as number)) * 100)
                return (
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 rounded-full" style={{ width: 60, backgroundColor: C.border }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: pct >= 85 ? '#10B981' : pct >= 70 ? C.orange : '#EF4444' }} />
                    </div>
                    <span className="font-bold text-xs" style={{ color: C.indigo }}>{pct}%</span>
                  </div>
                )
              },
            },
          ]}
          rows={attData as unknown as Record<string, unknown>[]}
        />
      </Card>
    </Section>
  )
}
