import { useState } from 'react'
import {
  Card, StatusBadge, PageHeader, PrimaryBtn, AccentBtn, GhostBtn,
  FilterBar, Section, C, ColDef,
} from '../components/shared'

// ─── Send Messages ─────────────────────────────────────────────────────────────
export function SendMessages() {
  const [channel, setChannel] = useState('Email')
  const [scheduled, setScheduled] = useState(false)
  const [recipients, setRecipients] = useState<string[]>(['World Athletics Volunteers'])

  const recipientGroups = [
    'World Athletics Volunteers', 'Swimming Open Volunteers', 'Cycling Tour Volunteers',
    'All Active Volunteers', 'Pending Verification', 'Medical Role', 'Marshal Role',
  ]

  const previewText = `Dear Volunteer,\n\nThis is a reminder about your upcoming shift at the World Athletics Championship.\n\nPlease ensure you arrive 30 minutes before your scheduled shift time.\n\nThank you,\nKridanex Team`

  return (
    <Section>
      <PageHeader title="Send Messages" subtitle="Communicate with volunteers across channels" />
      <div className="flex gap-5" style={{ height: 'calc(100vh - 200px)', minHeight: 500 }}>
        {/* Recipient panel */}
        <Card className="p-4" style={{ width: 220, flexShrink: 0, overflowY: 'auto' }}>
          <p className="text-xs font-bold mb-3" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Recipients</p>
          <div className="space-y-1">
            {recipientGroups.map((g) => (
              <button
                key={g}
                onClick={() => setRecipients((p) => p.includes(g) ? p.filter((r) => r !== g) : [...p, g])}
                className="w-full flex items-center gap-2 px-2 py-2 rounded text-left text-xs transition-colors"
                style={{
                  backgroundColor: recipients.includes(g) ? '#EEF2FF' : 'transparent',
                  color: recipients.includes(g) ? C.indigo : C.text,
                  fontWeight: recipients.includes(g) ? 600 : 400,
                }}
              >
                <span
                  className="w-4 h-4 rounded border flex items-center justify-center"
                  style={{
                    borderColor: recipients.includes(g) ? C.indigo : C.border,
                    backgroundColor: recipients.includes(g) ? C.indigo : 'transparent',
                  }}
                >
                  {recipients.includes(g) && <span className="text-white" style={{ fontSize: 8 }}>✓</span>}
                </span>
                {g}
              </button>
            ))}
          </div>
          <div className="mt-3 p-2 rounded" style={{ backgroundColor: C.bg }}>
            <p className="text-xs" style={{ color: C.muted }}>
              {recipients.length > 0 ? `${recipients.length} group(s) selected` : 'No recipients selected'}
            </p>
          </div>
        </Card>

        {/* Composer */}
        <Card className="flex-1 p-5 flex flex-col">
          {/* Channel selector */}
          <div className="mb-4">
            <p className="text-xs font-semibold mb-2" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Channel</p>
            <div className="flex gap-2">
              {['Email', 'SMS', 'Push', 'WhatsApp'].map((ch) => (
                <button
                  key={ch}
                  onClick={() => setChannel(ch)}
                  className="px-4 py-1.5 rounded text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: channel === ch ? C.indigo : C.bg,
                    color: channel === ch ? C.white : C.text,
                    border: `1px solid ${channel === ch ? C.indigo : C.border}`,
                  }}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          {/* Subject (email only) */}
          {channel === 'Email' && (
            <div className="mb-4">
              <label className="block text-xs font-semibold mb-1.5" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Subject</label>
              <input
                type="text"
                placeholder="Message subject…"
                defaultValue="Reminder: Upcoming Volunteer Shift"
                className="w-full text-xs rounded px-3 py-2 outline-none"
                style={{ border: `1px solid ${C.border}` }}
              />
            </div>
          )}

          {/* Message body */}
          <div className="flex-1 flex flex-col mb-4">
            <label className="block text-xs font-semibold mb-1.5" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Message</label>
            <textarea
              className="flex-1 text-xs rounded px-3 py-2 outline-none resize-none"
              style={{ border: `1px solid ${C.border}`, minHeight: 160 }}
              defaultValue={previewText}
            />
          </div>

          {/* Schedule toggle */}
          <div className="flex items-center gap-3 mb-5 pb-5" style={{ borderBottom: `1px solid ${C.border}` }}>
            <button
              onClick={() => setScheduled(!scheduled)}
              className="relative w-10 h-5 rounded-full transition-colors"
              style={{ backgroundColor: scheduled ? C.orange : C.border }}
            >
              <span
                className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform"
                style={{ transform: scheduled ? 'translateX(22px)' : 'translateX(2px)' }}
              />
            </button>
            <span className="text-xs font-semibold" style={{ color: C.indigo }}>Schedule for later</span>
            {scheduled && (
              <input
                type="datetime-local"
                className="text-xs rounded px-3 py-1.5 outline-none"
                style={{ border: `1px solid ${C.border}` }}
              />
            )}
          </div>

          <div className="flex gap-3">
            <GhostBtn small>Save as Draft</GhostBtn>
            <PrimaryBtn>Preview</PrimaryBtn>
            <AccentBtn>{scheduled ? '📅 Schedule' : '📤 Send Now'}</AccentBtn>
          </div>
        </Card>

        {/* Preview panel */}
        <Card className="p-4" style={{ width: 240, flexShrink: 0 }}>
          <p className="text-xs font-bold mb-3" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Preview</p>
          <div className="rounded-lg p-3" style={{ backgroundColor: C.bg, border: `1px solid ${C.border}` }}>
            <div className="flex items-center gap-2 mb-3 pb-2" style={{ borderBottom: `1px solid ${C.border}` }}>
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: C.orange }} />
              <div>
                <p className="text-xs font-semibold" style={{ color: C.indigo }}>Kridanex VMS</p>
                <p className="text-xs" style={{ color: C.muted }}>noreply@kridanex.in</p>
              </div>
            </div>
            <p className="text-xs font-semibold mb-2" style={{ color: C.indigo }}>Reminder: Upcoming Volunteer Shift</p>
            <p className="text-xs whitespace-pre-line" style={{ color: C.text, fontSize: 10 }}>{previewText}</p>
          </div>
          <div className="mt-3 p-2 rounded" style={{ backgroundColor: '#EEF2FF' }}>
            <p className="text-xs font-semibold" style={{ color: C.indigo }}>Estimated reach</p>
            <p className="text-xl font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>420</p>
            <p className="text-xs" style={{ color: C.muted }}>volunteers</p>
          </div>
        </Card>
      </div>
    </Section>
  )
}

// ─── Sent Messages ─────────────────────────────────────────────────────────────
const SENT: Record<string, unknown>[] = [
  { id: 'MSG-001', subject: 'Reminder: Upcoming Volunteer Shift', channel: 'Email', recipients: 420, delivered: 418, read: 312, sent: '22 Jul 2026 09:00', status: 'Sent' },
  { id: 'MSG-002', subject: 'Document Verification Required', channel: 'SMS', recipients: 189, delivered: 189, read: 189, sent: '20 Jul 2026 14:30', status: 'Sent' },
  { id: 'MSG-003', subject: 'Welcome to Kridanex VMS!', channel: 'Email', recipients: 2840, delivered: 2831, read: 1920, sent: '1 Jun 2026 10:00', status: 'Sent' },
  { id: 'MSG-004', subject: 'Assignment Offer — Marshal Role', channel: 'Push', recipients: 300, delivered: 278, read: 210, sent: '15 Jul 2026 11:00', status: 'Sent' },
  { id: 'MSG-005', subject: 'Shift Roster Update', channel: 'WhatsApp', recipients: 140, delivered: 0, read: 0, sent: '24 Jul 2026 08:00', status: 'Scheduled' },
]

export function SentMessages() {
  const [expanded, setExpanded] = useState<string | null>(null)

  const cols: ColDef[] = [
    { key: 'id', label: 'ID', width: '90px' },
    { key: 'subject', label: 'Subject' },
    { key: 'channel', label: 'Channel' },
    { key: 'recipients', label: 'Recipients' },
    {
      key: 'delivered', label: 'Delivered',
      render: (v, r) => (
        <span className="font-semibold" style={{ color: '#10B981' }}>
          {v as number} ({r.recipients ? Math.round(((v as number) / (r.recipients as number)) * 100) : 0}%)
        </span>
      ),
    },
    {
      key: 'read', label: 'Read',
      render: (v, r) => (
        <span className="font-semibold" style={{ color: C.orange }}>
          {v as number} ({r.delivered ? Math.round(((v as number) / (r.delivered as number)) * 100) : 0}%)
        </span>
      ),
    },
    { key: 'sent', label: 'Sent At' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'expand', label: '',
      render: (_, r) => (
        <button
          onClick={() => setExpanded(expanded === r.id as string ? null : r.id as string)}
          className="text-xs px-2 py-1 rounded"
          style={{ backgroundColor: '#EFF6FF', color: C.indigo }}
        >
          {expanded === r.id ? '▲ Less' : '▼ Detail'}
        </button>
      ),
    },
  ]

  return (
    <Section>
      <PageHeader title="Sent Messages" subtitle="Message delivery history" />
      <FilterBar filters={['All Channels', 'All Status', 'Date Range']} />
      <Card className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr style={{ borderBottom: `2px solid ${C.border}` }}>
                {['ID', 'Subject', 'Channel', 'Recipients', 'Delivered', 'Read', 'Sent At', 'Status', ''].map((h) => (
                  <th key={h} className="pb-2 pr-4 text-xs font-bold uppercase tracking-wide" style={{ color: C.muted, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SENT.map((row, i) => (
                <>
                  <tr key={row.id as string} style={{ backgroundColor: i % 2 === 1 ? C.bg : C.white }}>
                    {cols.map((c) => (
                      <td key={c.key} className="py-2.5 pr-4 text-xs" style={{ color: C.text }}>
                        {c.render ? c.render(row[c.key], row) : String(row[c.key] ?? '')}
                      </td>
                    ))}
                  </tr>
                  {expanded === row.id && (
                    <tr key={`${row.id}-detail`}>
                      <td colSpan={cols.length} className="px-4 py-4" style={{ backgroundColor: '#F0F4FF', borderBottom: `1px solid ${C.border}` }}>
                        <div className="grid grid-cols-4 gap-4">
                          {[
                            { label: 'Delivery Rate', value: `${Math.round(((row.delivered as number) / (row.recipients as number)) * 100)}%`, color: '#10B981' },
                            { label: 'Open Rate', value: `${row.delivered ? Math.round(((row.read as number) / (row.delivered as number)) * 100) : 0}%`, color: C.orange },
                            { label: 'Bounced', value: `${(row.recipients as number) - (row.delivered as number)}`, color: '#EF4444' },
                            { label: 'Unsubscribed', value: '0', color: C.muted },
                          ].map((s) => (
                            <div key={s.label} className="text-center p-2 rounded bg-white">
                              <p className="text-xs" style={{ color: C.muted }}>{s.label}</p>
                              <p className="text-lg font-bold" style={{ color: s.color, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{s.value}</p>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Section>
  )
}
