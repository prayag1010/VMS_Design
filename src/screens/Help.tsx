import { useState } from 'react'
import {
  Card, PageHeader, PrimaryBtn, GhostBtn, Section, C,
} from '../components/shared'

// ─── Help Centre ──────────────────────────────────────────────────────────────
const FAQ = [
  { q: 'How do I register volunteers in bulk?', a: 'Use Volunteer Management → Bulk Import. Download the CSV template, fill in volunteer data, then upload the file. The system validates each row and shows you errors before importing.' },
  { q: 'How does the QR check-in work?', a: 'Create an attendance session under Attendance → Sessions. Display the QR code on the Self Check-in screen. Volunteers scan with the Kridanex app to mark attendance.' },
  { q: 'Can I export data to Excel?', a: 'Yes. Most list views and reports have an Export button in the top right. Exports are available as CSV or PDF.' },
  { q: 'How do I approve a payout batch?', a: 'Go to Payment & Rewards → Payout Batches. Click the Approve button next to a batch in Pending status. Finance Officer role is required.' },
  { q: 'How do I assign roles to users?', a: 'Go to Administration → Role Permissions. Select the role and toggle permissions per module. User-to-role assignment is under Administration → Users.' },
]

export function HelpCentre() {
  const [open, setOpen] = useState<number | null>(null)
  const [search, setSearch] = useState('')

  const filtered = FAQ.filter((f) => f.q.toLowerCase().includes(search.toLowerCase()))

  return (
    <Section>
      <PageHeader title="Help Centre" subtitle="Frequently asked questions and support resources" />
      <div className="max-w-3xl">
        {/* Search */}
        <div
          className="flex items-center gap-2 rounded-xl px-4 py-3 mb-6"
          style={{ border: `2px solid ${C.indigo}`, backgroundColor: C.white }}
        >
          <span className="text-lg">🔍</span>
          <input
            type="text"
            placeholder="Search help articles…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 text-sm outline-none"
            style={{ color: C.textPrimary }}
          />
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: '📋', label: 'Getting Started', sub: '5 articles' },
            { icon: '👥', label: 'Volunteer Management', sub: '12 articles' },
            { icon: '📅', label: 'Event Management', sub: '8 articles' },
            { icon: '✅', label: 'Attendance Tracking', sub: '7 articles' },
            { icon: '💰', label: 'Payments & Rewards', sub: '6 articles' },
            { icon: '🔧', label: 'Administration', sub: '4 articles' },
          ].map((c) => (
            <Card
              key={c.label}
              className="p-4 flex items-start gap-3 cursor-pointer hover:shadow-md transition-shadow"
            >
              <span className="text-2xl">{c.icon}</span>
              <div>
                <p className="text-xs font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{c.label}</p>
                <p className="text-xs mt-0.5" style={{ color: C.muted }}>{c.sub}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* FAQ accordion */}
        <h3 className="text-sm font-bold mb-3" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Frequently Asked Questions</h3>
        <div className="space-y-2">
          {filtered.map((faq, i) => (
            <Card key={i} className="overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{faq.q}</span>
                <span className="text-base ml-4 shrink-0" style={{ color: C.orange }}>{open === i ? '▲' : '▼'}</span>
              </button>
              {open === i && (
                <div className="px-5 pb-4">
                  <p className="text-sm" style={{ color: C.text, lineHeight: 1.6 }}>{faq.a}</p>
                </div>
              )}
            </Card>
          ))}
          {filtered.length === 0 && (
            <p className="text-sm text-center py-8" style={{ color: C.muted }}>No articles found for "{search}"</p>
          )}
        </div>

        <div className="mt-6 p-5 rounded-xl text-center" style={{ backgroundColor: '#EEF2FF' }}>
          <p className="text-sm font-bold mb-1" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Didn't find your answer?</p>
          <p className="text-xs mb-3" style={{ color: C.muted }}>Contact our support team</p>
          <PrimaryBtn>📧 Contact Support</PrimaryBtn>
        </div>
      </div>
    </Section>
  )
}

// ─── User Flows ────────────────────────────────────────────────────────────────
const FLOWS = [
  {
    title: 'Volunteer Registration Flow',
    steps: ['Admin adds volunteer', 'Volunteer receives invite', 'Volunteer submits documents', 'Verification Queue review', 'Approved / Rejected', 'Assignment offered', 'Volunteer accepts', 'Roster scheduled', 'Event day check-in', 'Payout processed'],
    color: '#10B981',
  },
  {
    title: 'Event Lifecycle Flow',
    steps: ['Admin creates event', 'Event published', 'Registration opens', 'Requirement plans set', 'Assignments sent', 'Roster finalized', 'Event goes live', 'Attendance tracked', 'Event completed', 'Reports generated'],
    color: C.indigo,
  },
  {
    title: 'Payment Processing Flow',
    steps: ['Event completed', 'Attendance verified', 'Stipend rules applied', 'Payout batch created', 'Finance approval', 'Gateway processing', 'Payment transferred', 'TDS deducted', 'Certificate generated', 'History logged'],
    color: C.orange,
  },
]

export function UserFlows() {
  return (
    <Section>
      <PageHeader title="User Flows" subtitle="End-to-end process diagrams" />
      <div className="space-y-6">
        {FLOWS.map((flow) => (
          <Card key={flow.title} className="p-6">
            <p className="text-sm font-bold mb-5" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{flow.title}</p>
            <div className="flex items-start gap-1 flex-wrap">
              {flow.steps.map((step, i) => (
                <div key={i} className="flex items-center gap-1">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{ backgroundColor: flow.color, fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      {i + 1}
                    </div>
                    <p className="text-xs text-center mt-1.5" style={{ color: C.text, maxWidth: 80, lineHeight: 1.3 }}>{step}</p>
                  </div>
                  {i < flow.steps.length - 1 && (
                    <div className="w-6 h-0.5 mb-6 shrink-0" style={{ backgroundColor: `${flow.color}50`, marginTop: -24 }} />
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}

// ─── User Manual ──────────────────────────────────────────────────────────────
const MANUAL_SECTIONS = [
  { icon: '1.', title: 'Introduction', sub: 'About Kridanex VMS and system overview', pages: 4 },
  { icon: '2.', title: 'Getting Started', sub: 'Login, dashboard navigation, user settings', pages: 8 },
  { icon: '3.', title: 'Volunteer Management', sub: 'Registration, documents, verification', pages: 24 },
  { icon: '4.', title: 'Event Management', sub: 'Creating events, calendar, requirements', pages: 18 },
  { icon: '5.', title: 'Assignment Management', sub: 'Offers, tracking, reports', pages: 14 },
  { icon: '6.', title: 'Shift Roster', sub: 'Batches, grid management, coverage', pages: 12 },
  { icon: '7.', title: 'Attendance Tracking', sub: 'Sessions, check-in flows, marking', pages: 20 },
  { icon: '8.', title: 'Payment & Rewards', sub: 'Stipends, allowances, payouts, TDS', pages: 16 },
  { icon: '9.', title: 'Communications', sub: 'Messaging channels and templates', pages: 8 },
  { icon: '10.', title: 'Reports & Analytics', sub: 'All report types and exports', pages: 10 },
  { icon: '11.', title: 'Administration', sub: 'Users, roles, permissions, master data', pages: 12 },
]

export function UserManual() {
  return (
    <Section>
      <PageHeader
        title="User Manual"
        subtitle="Complete system documentation"
        actions={
          <>
            <GhostBtn small>↓ Download PDF</GhostBtn>
            <PrimaryBtn small>↓ Download Full Manual</PrimaryBtn>
          </>
        }
      />
      <div className="grid grid-cols-2 gap-4">
        {MANUAL_SECTIONS.map((s) => (
          <Card key={s.title} className="flex items-start gap-4 p-4 cursor-pointer hover:shadow-md transition-shadow">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold shrink-0"
              style={{ backgroundColor: '#EEF2FF', color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              {s.icon}
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{s.title}</p>
              <p className="text-xs mt-0.5" style={{ color: C.muted }}>{s.sub}</p>
              <p className="text-xs mt-1.5" style={{ color: C.orange }}>📄 {s.pages} pages →</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
