import { useMemo, useState } from 'react'
import Button from '@mui/material/Button'
import CssBaseline from '@mui/material/CssBaseline'
import IconButton from '@mui/material/IconButton'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import {
  BarChart3, CalendarDays, CircleCheck, CircleHelp, ClipboardList, LayoutDashboard,
  Link2, MessageSquare, Moon, Plus, Settings, Sun, Table2, Users, WalletCards, type LucideIcon,
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import kridanexLogo from '@/imports/kridanex-logo.png'
import { Avatar, StatusBadge, Card, C } from './components/shared'

// ─── Volunteer screens ────────────────────────────────────────────────────────
import {
  AllVolunteers, AddVolunteer, BulkImport, BulkImportDocuments,
  VolunteerAdvancedSearch, VerificationQueue,
} from './screens/Volunteers'
// ─── Event screens ─────────────────────────────────────────────────────────────
import { EventList, AddEvent, EventCalendar, EventAdvancedSearch, EventReports } from './screens/Events'
// ─── Requirements ─────────────────────────────────────────────────────────────
import { RequirementPlans } from './screens/Requirements'
// ─── Assignments ──────────────────────────────────────────────────────────────
import { AssignmentDashboard, Assignments, OfferTracking, AssignmentReports } from './screens/Assignments'
// ─── Roster ───────────────────────────────────────────────────────────────────
import { AllEventsRoster, RosterDashboard, RosterBatches, RosterGrid, RosterReports } from './screens/Roster'
// ─── Attendance ───────────────────────────────────────────────────────────────
import {
  AttendanceFlow, AttendanceDashboard, Sessions, SelfCheckIn,
  LiveCheckIn, LiveCheckOut, SupervisorMarking, AttendanceList, AttendanceReports,
} from './screens/Attendance'
// ─── Payments ─────────────────────────────────────────────────────────────────
import {
  StipendRules, AllowanceTypes, AllowanceRules, PayoutBatches,
  PaymentHistory, TDSCertificates, GatewaySettings,
} from './screens/Payments'
// ─── Communications ───────────────────────────────────────────────────────────
import { SendMessages, SentMessages } from './screens/Communications'
// ─── Reports ──────────────────────────────────────────────────────────────────
import { ReportsAnalytics } from './screens/ReportsAnalytics'
// ─── Administration ───────────────────────────────────────────────────────────
import { AdminUsers, MasterData, AdminRoles, AdminPermissions, RolePermissions } from './screens/Administration'
// ─── Help ─────────────────────────────────────────────────────────────────────
import { HelpCentre, UserFlows, UserManual } from './screens/Help'

// ─── Nav config ───────────────────────────────────────────────────────────────
type NavItem = { id: string; label: string; icon: string; children?: NavItem[] }

const NAV: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
  {
    id: '_volunteers', label: 'Volunteer Management', icon: '👥',
    children: [
      { id: 'vol-all', label: 'All Volunteers', icon: '' },
      { id: 'vol-add', label: 'Add Volunteer', icon: '' },
      { id: 'vol-import', label: 'Bulk Import', icon: '' },
      { id: 'vol-import-docs', label: 'Bulk Import Documents', icon: '' },
      { id: 'vol-search', label: 'Advanced Search', icon: '' },
      { id: 'vol-queue', label: 'Verification Queue', icon: '' },
    ],
  },
  {
    id: '_events', label: 'Event Management', icon: '📅',
    children: [
      { id: 'ev-list', label: 'Event List', icon: '' },
      { id: 'ev-add', label: 'Add Event', icon: '' },
      { id: 'ev-calendar', label: 'Event Calendar', icon: '' },
      { id: 'ev-search', label: 'Advanced Search', icon: '' },
      { id: 'ev-reports', label: 'Reports', icon: '' },
    ],
  },
  {
    id: '_requirements', label: 'Requirement Planning', icon: '📋',
    children: [{ id: 'req-plans', label: 'Requirement Plans', icon: '' }],
  },
  {
    id: '_assignments', label: 'Assignment Management', icon: '🔗',
    children: [
      { id: 'asgn-dash', label: 'Assignment Dashboard', icon: '' },
      { id: 'asgn-list', label: 'Assignments', icon: '' },
      { id: 'asgn-offers', label: 'Offer Tracking', icon: '' },
      { id: 'asgn-reports', label: 'Reports', icon: '' },
    ],
  },
  {
    id: '_roster', label: 'Shift Roster', icon: '📊',
    children: [
      { id: 'roster-all', label: 'All Events Roster', icon: '' },
      { id: 'roster-dash', label: 'Roster Dashboard', icon: '' },
      { id: 'roster-batches', label: 'Roster Batches', icon: '' },
      { id: 'roster-grid', label: 'Roster Grid', icon: '' },
      { id: 'roster-reports', label: 'Reports', icon: '' },
    ],
  },
  {
    id: '_attendance', label: 'Attendance', icon: '✓',
    children: [
      { id: 'att-flow', label: 'Attendance Flow', icon: '' },
      { id: 'att-dash', label: 'Dashboard', icon: '' },
      { id: 'att-sessions', label: 'Sessions', icon: '' },
      { id: 'att-selfcheckin', label: 'Self Check-in', icon: '' },
      { id: 'att-checkin', label: 'Live Check-in', icon: '' },
      { id: 'att-checkout', label: 'Live Check-out', icon: '' },
      { id: 'att-supervisor', label: 'Supervisor Marking', icon: '' },
      { id: 'att-list', label: 'Attendance List', icon: '' },
      { id: 'att-reports', label: 'Reports', icon: '' },
    ],
  },
  {
    id: '_payments', label: 'Payment & Rewards', icon: '💰',
    children: [
      { id: 'pay-stipend', label: 'Stipend Rules', icon: '' },
      { id: 'pay-allowance-types', label: 'Allowance Types', icon: '' },
      { id: 'pay-allowance-rules', label: 'Allowance Rules', icon: '' },
      { id: 'pay-batches', label: 'Payout Batches', icon: '' },
      { id: 'pay-history', label: 'Payment History', icon: '' },
      { id: 'pay-tds', label: 'TDS Certificates', icon: '' },
      { id: 'pay-gateway', label: 'Gateway Settings', icon: '' },
    ],
  },
  {
    id: '_comms', label: 'Communications', icon: '💬',
    children: [
      { id: 'comm-send', label: 'Send Messages', icon: '' },
      { id: 'comm-sent', label: 'Sent Messages', icon: '' },
    ],
  },
  {
    id: '_reports', label: 'Reports & Analytics', icon: '📈',
    children: [{ id: 'rpt-analytics', label: 'Event-wise Vol. Attendance', icon: '' }],
  },
  {
    id: '_admin', label: 'Administration', icon: '⚙️',
    children: [
      { id: 'adm-users', label: 'Users', icon: '' },
      { id: 'adm-master', label: 'Master Data', icon: '' },
      { id: 'adm-roles', label: 'Roles', icon: '' },
      { id: 'adm-permissions', label: 'Permissions', icon: '' },
      { id: 'adm-role-perms', label: 'Role Permissions', icon: '' },
    ],
  },
  {
    id: '_help', label: 'Help & Support', icon: '❓',
    children: [
      { id: 'help-centre', label: 'Help Centre', icon: '' },
      { id: 'help-flows', label: 'User Flows', icon: '' },
      { id: 'help-manual', label: 'User Manual', icon: '' },
    ],
  },
]

// ─── Header metadata ──────────────────────────────────────────────────────────
const META: Record<string, { title: string; breadcrumb: string[] }> = {
  dashboard:           { title: 'Dashboard', breadcrumb: ['Home', 'Dashboard'] },
  'vol-all':           { title: 'All Volunteers', breadcrumb: ['Volunteer Management', 'All Volunteers'] },
  'vol-add':           { title: 'Add Volunteer', breadcrumb: ['Volunteer Management', 'Add Volunteer'] },
  'vol-import':        { title: 'Bulk Import', breadcrumb: ['Volunteer Management', 'Bulk Import'] },
  'vol-import-docs':   { title: 'Bulk Import Documents', breadcrumb: ['Volunteer Management', 'Bulk Import Documents'] },
  'vol-search':        { title: 'Advanced Search', breadcrumb: ['Volunteer Management', 'Advanced Search'] },
  'vol-queue':         { title: 'Verification Queue', breadcrumb: ['Volunteer Management', 'Verification Queue'] },
  'ev-list':           { title: 'Event List', breadcrumb: ['Event Management', 'Event List'] },
  'ev-add':            { title: 'Add Event', breadcrumb: ['Event Management', 'Add Event'] },
  'ev-calendar':       { title: 'Event Calendar', breadcrumb: ['Event Management', 'Calendar'] },
  'ev-search':         { title: 'Advanced Search', breadcrumb: ['Event Management', 'Advanced Search'] },
  'ev-reports':        { title: 'Reports', breadcrumb: ['Event Management', 'Reports'] },
  'req-plans':         { title: 'Requirement Plans', breadcrumb: ['Requirement Planning', 'Plans'] },
  'asgn-dash':         { title: 'Assignment Dashboard', breadcrumb: ['Assignment Management', 'Dashboard'] },
  'asgn-list':         { title: 'Assignments', breadcrumb: ['Assignment Management', 'Assignments'] },
  'asgn-offers':       { title: 'Offer Tracking', breadcrumb: ['Assignment Management', 'Offer Tracking'] },
  'asgn-reports':      { title: 'Reports', breadcrumb: ['Assignment Management', 'Reports'] },
  'roster-all':        { title: 'All Events Roster', breadcrumb: ['Shift Roster', 'All Events'] },
  'roster-dash':       { title: 'Roster Dashboard', breadcrumb: ['Shift Roster', 'Dashboard'] },
  'roster-batches':    { title: 'Roster Batches', breadcrumb: ['Shift Roster', 'Batches'] },
  'roster-grid':       { title: 'Roster Grid', breadcrumb: ['Shift Roster', 'Grid'] },
  'roster-reports':    { title: 'Reports', breadcrumb: ['Shift Roster', 'Reports'] },
  'att-flow':          { title: 'Attendance Flow', breadcrumb: ['Attendance', 'Flow'] },
  'att-dash':          { title: 'Attendance Dashboard', breadcrumb: ['Attendance', 'Dashboard'] },
  'att-sessions':      { title: 'Sessions', breadcrumb: ['Attendance', 'Sessions'] },
  'att-selfcheckin':   { title: 'Self Check-in', breadcrumb: ['Attendance', 'Self Check-in'] },
  'att-checkin':       { title: 'Live Check-in', breadcrumb: ['Attendance', 'Live Check-in'] },
  'att-checkout':      { title: 'Live Check-out', breadcrumb: ['Attendance', 'Live Check-out'] },
  'att-supervisor':    { title: 'Supervisor Marking', breadcrumb: ['Attendance', 'Supervisor Marking'] },
  'att-list':          { title: 'Attendance List', breadcrumb: ['Attendance', 'Attendance List'] },
  'att-reports':       { title: 'Reports', breadcrumb: ['Attendance', 'Reports'] },
  'pay-stipend':       { title: 'Stipend Rules', breadcrumb: ['Payment & Rewards', 'Stipend Rules'] },
  'pay-allowance-types': { title: 'Allowance Types', breadcrumb: ['Payment & Rewards', 'Allowance Types'] },
  'pay-allowance-rules': { title: 'Allowance Rules', breadcrumb: ['Payment & Rewards', 'Allowance Rules'] },
  'pay-batches':       { title: 'Payout Batches', breadcrumb: ['Payment & Rewards', 'Payout Batches'] },
  'pay-history':       { title: 'Payment History', breadcrumb: ['Payment & Rewards', 'Payment History'] },
  'pay-tds':           { title: 'TDS Certificates', breadcrumb: ['Payment & Rewards', 'TDS Certificates'] },
  'pay-gateway':       { title: 'Gateway Settings', breadcrumb: ['Payment & Rewards', 'Gateway Settings'] },
  'comm-send':         { title: 'Send Messages', breadcrumb: ['Communications', 'Send Messages'] },
  'comm-sent':         { title: 'Sent Messages', breadcrumb: ['Communications', 'Sent Messages'] },
  'rpt-analytics':     { title: 'Reports & Analytics', breadcrumb: ['Reports', 'Volunteer Attendance'] },
  'adm-users':         { title: 'Users', breadcrumb: ['Administration', 'Users'] },
  'adm-master':        { title: 'Master Data', breadcrumb: ['Administration', 'Master Data'] },
  'adm-roles':         { title: 'Roles', breadcrumb: ['Administration', 'Roles'] },
  'adm-permissions':   { title: 'Permissions', breadcrumb: ['Administration', 'Permissions'] },
  'adm-role-perms':    { title: 'Role Permissions', breadcrumb: ['Administration', 'Role Permissions'] },
  'help-centre':       { title: 'Help Centre', breadcrumb: ['Help & Support', 'Help Centre'] },
  'help-flows':        { title: 'User Flows', breadcrumb: ['Help & Support', 'User Flows'] },
  'help-manual':       { title: 'User Manual', breadcrumb: ['Help & Support', 'User Manual'] },
}

// ─── Screen router ─────────────────────────────────────────────────────────────
function Screen({ id }: { id: string }) {
  switch (id) {
    case 'dashboard':         return <Dashboard />
    case 'vol-all':           return <AllVolunteers />
    case 'vol-add':           return <AddVolunteer />
    case 'vol-import':        return <BulkImport />
    case 'vol-import-docs':   return <BulkImportDocuments />
    case 'vol-search':        return <VolunteerAdvancedSearch />
    case 'vol-queue':         return <VerificationQueue />
    case 'ev-list':           return <EventList />
    case 'ev-add':            return <AddEvent />
    case 'ev-calendar':       return <EventCalendar />
    case 'ev-search':         return <EventAdvancedSearch />
    case 'ev-reports':        return <EventReports />
    case 'req-plans':         return <RequirementPlans />
    case 'asgn-dash':         return <AssignmentDashboard />
    case 'asgn-list':         return <Assignments />
    case 'asgn-offers':       return <OfferTracking />
    case 'asgn-reports':      return <AssignmentReports />
    case 'roster-all':        return <AllEventsRoster />
    case 'roster-dash':       return <RosterDashboard />
    case 'roster-batches':    return <RosterBatches />
    case 'roster-grid':       return <RosterGrid />
    case 'roster-reports':    return <RosterReports />
    case 'att-flow':          return <AttendanceFlow />
    case 'att-dash':          return <AttendanceDashboard />
    case 'att-sessions':      return <Sessions />
    case 'att-selfcheckin':   return <SelfCheckIn />
    case 'att-checkin':       return <LiveCheckIn />
    case 'att-checkout':      return <LiveCheckOut />
    case 'att-supervisor':    return <SupervisorMarking />
    case 'att-list':          return <AttendanceList />
    case 'att-reports':       return <AttendanceReports />
    case 'pay-stipend':       return <StipendRules />
    case 'pay-allowance-types': return <AllowanceTypes />
    case 'pay-allowance-rules': return <AllowanceRules />
    case 'pay-batches':       return <PayoutBatches />
    case 'pay-history':       return <PaymentHistory />
    case 'pay-tds':           return <TDSCertificates />
    case 'pay-gateway':       return <GatewaySettings />
    case 'comm-send':         return <SendMessages />
    case 'comm-sent':         return <SentMessages />
    case 'rpt-analytics':     return <ReportsAnalytics />
    case 'adm-users':         return <AdminUsers />
    case 'adm-master':        return <MasterData />
    case 'adm-roles':         return <AdminRoles />
    case 'adm-permissions':   return <AdminPermissions />
    case 'adm-role-perms':    return <RolePermissions />
    case 'help-centre':       return <HelpCentre />
    case 'help-flows':        return <UserFlows />
    case 'help-manual':       return <UserManual />
    default:                  return <Dashboard />
  }
}

const MODULE_ICONS: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  _volunteers: Users,
  _events: CalendarDays,
  _requirements: ClipboardList,
  _assignments: Link2,
  _roster: Table2,
  _attendance: CircleCheck,
  _payments: WalletCards,
  _comms: MessageSquare,
  _reports: BarChart3,
  _admin: Settings,
  _help: CircleHelp,
}

function ModuleIcon({ id }: { id: string }) {
  const Icon = MODULE_ICONS[id] ?? CircleHelp
  return <Icon aria-hidden="true" className="module-icon h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  const defaultExpanded: Record<string, boolean> = {}
  NAV.forEach((item) => {
    if (item.children?.some((c) => c.id === active)) defaultExpanded[item.id] = true
  })
  const [expanded, setExpanded] = useState<Record<string, boolean>>(defaultExpanded)

  const toggle = (id: string) => setExpanded((p) => ({ ...p, [id]: !p[id] }))

  return (
      <aside
        style={{ width: 240, backgroundColor: 'var(--sidebar-dark)', minHeight: '100vh' }}
        className="app-sidebar fixed top-0 left-0 z-30 flex flex-col"
      >
        <div className="flex items-center px-5 h-16 shrink-0 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <img src={kridanexLogo} alt="Kridanex" className="h-7 object-contain" />
        </div>
        <nav className="flex-1 overflow-y-auto py-2" style={{ scrollbarWidth: 'none' }}>
          {NAV.map((item) => {
            const hasChildren = Boolean(item.children?.length)
            const isActive = active === item.id || item.children?.some((c) => c.id === active)
            const isExp = expanded[item.id]
            return (
              <div key={item.id}>
                <button
                  onClick={() => hasChildren ? toggle(item.id) : onSelect(item.id)}
                  className="sidebar-nav-item w-full flex items-center gap-3 py-2.5 text-xs transition-all"
                  aria-expanded={hasChildren ? isExp : undefined}
                  style={{
                    paddingLeft: 16,
                    paddingRight: 12,
                    color: isActive ? '#C65A32' : 'var(--text-primary)',
                    backgroundColor: isActive && !hasChildren ? '#FAEDE8' : 'transparent',
                    borderLeft: isActive && !hasChildren ? '3px solid #C65A32' : '3px solid transparent',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  <span className="w-5 flex justify-center" style={{ color: isActive ? '#C65A32' : '#536B7A' }}><ModuleIcon id={item.id} /></span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {hasChildren && (
                    <span className="text-xs opacity-60">{isExp ? '▾' : '▸'}</span>
                  )}
                </button>
                {hasChildren && isExp && (
                  <div style={{ backgroundColor: 'var(--surface-subtle)' }}>
                    {item.children!.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => onSelect(child.id)}
                        className="sidebar-nav-child w-full flex items-center py-2 text-xs transition-all"
                        style={{
                          paddingLeft: 44,
                          paddingRight: 12,
                          color: active === child.id ? '#C65A32' : '#536B7A',
                          backgroundColor: active === child.id ? '#FAEDE8' : 'transparent',
                          borderLeft: active === child.id ? '3px solid #C65A32' : '3px solid transparent',
                          fontWeight: active === child.id ? 600 : 500,
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
        <div
          className="flex items-center gap-3 px-4 py-4 shrink-0"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <Avatar initials="SA" size={36} />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Super Admin</p>
            <p className="text-xs truncate" style={{ color: 'var(--muted)' }}>Administrator</p>
          </div>
          <button className="opacity-50 hover:opacity-90 transition-opacity" style={{ color: 'var(--text-primary)' }}>⏻</button>
        </div>
      </aside>
  )
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header({ id, isDark, onToggleTheme }: { id: string; isDark: boolean; onToggleTheme: () => void }) {
  const m = META[id] ?? { title: 'Kridanex', breadcrumb: ['Home'] }
  return (
    <header
      className="app-header fixed top-0 right-0 z-20 flex items-center justify-between px-6"
      style={{ height: 64, backgroundColor: 'var(--sidebar-dark)', left: 240 }}
    >
      <div>
        <h1 className="text-sm font-bold leading-none tracking-tight" style={{ color: 'var(--text-primary)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {m.title}
        </h1>
        <p className="text-xs mt-1" style={{ color: 'var(--muted)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {m.breadcrumb.join(' / ')}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div
          className="app-global-search flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs border"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--muted)', width: 220 }}
        >
          <span>🔍</span><span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Search Kridanex…</span>
        </div>
        <button className="relative opacity-80 hover:opacity-100 transition-opacity p-1" style={{ color: 'var(--text-primary)' }}>
          <span className="text-base">🔔</span>
          <span
            className="absolute top-0 right-0 w-4 h-4 rounded-full text-white flex items-center justify-center font-bold"
            style={{ backgroundColor: '#C65A32', fontSize: 9, fontFamily: 'JetBrains Mono, monospace' }}
          >3</span>
        </button>
        <Button
          variant="contained"
          size="small"
          startIcon={<Plus size={15} strokeWidth={2.5} />}
          sx={{
            bgcolor: '#C65A32',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600,
            textTransform: 'none',
            boxShadow: '0 4px 14px rgba(198, 90, 50, 0.24)',
            borderRadius: '8px',
            '&:hover': {
              bgcolor: '#AF4D29',
              boxShadow: '0 8px 20px rgba(175, 77, 41, 0.32)',
            },
            '&:active': { bgcolor: '#8E3719' },
          }}
        >
          Add
        </Button>
        <IconButton
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={onToggleTheme}
          size="small"
          sx={{ color: 'var(--muted)', '&:hover': { backgroundColor: '#FAEDE8', color: '#C65A32' } }}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </IconButton>
        <Avatar initials="SA" size={34} />
      </div>
    </header>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
const sparkData = [{ v: 420 }, { v: 580 }, { v: 510 }, { v: 650 }, { v: 720 }, { v: 680 }, { v: 810 }]
const trendData = [
  { date: 'Jun 1', v: 42 }, { date: 'Jun 5', v: 68 }, { date: 'Jun 10', v: 55 },
  { date: 'Jun 15', v: 90 }, { date: 'Jun 20', v: 74 }, { date: 'Jun 25', v: 112 },
  { date: 'Jun 30', v: 98 }, { date: 'Jul 5', v: 130 }, { date: 'Jul 10', v: 118 },
  { date: 'Jul 15', v: 145 }, { date: 'Jul 20', v: 160 }, { date: 'Jul 23', v: 153 },
]
const donutData = [
  { name: 'Draft', value: 4, color: '#B8B8B2' }, // Dove Grey
  { name: 'Published', value: 7, color: '#536B7A' }, // Slate Blue
  { name: 'Open for Reg.', value: 5, color: '#C65A32' }, // Burnt Orange
  { name: 'Assignment', value: 3, color: '#C8952E' }, // Ochre
  { name: 'Completed', value: 6, color: '#172532' }, // Midnight
  { name: 'Pending', value: 2, color: '#AF4D29' }, // Burnt Orange Hover
  { name: 'Approved', value: 4, color: '#536B7A' }, // Slate Blue
  { name: 'Rejected', value: 1, color: '#8E3719' }, // Burnt Orange Active
  { name: 'Cancelled', value: 2, color: '#888A85' }, // Light Text
  { name: 'Postponed', value: 2, color: '#D6D6CE' },
]
const donutTotal = donutData.reduce((s, d) => s + d.value, 0)
const volStatuses = [
  { label: 'Registered', pct: 100, count: 2840, color: '#536B7A' }, // Slate Blue
  { label: 'Under Review', pct: 64, count: 1820, color: '#C8952E' }, // Ochre
  { label: 'Verified', pct: 51, count: 1440, color: '#C65A32' }, // Burnt Orange
  { label: 'Approved', pct: 42, count: 1190, color: '#172532' }, // Midnight
  { label: 'Rejected', pct: 8, count: 220, color: '#8E3719' }, // Active/Pressed
]
const activities = [
  { initials: 'AK', name: 'Arjun Kumar', email: 'arjun.k@mail.com', event: 'World Athletics', role: 'Marshal', date: '23 Jul 2026', status: 'Active' },
  { initials: 'SM', name: 'Sneha Mehta', email: 'sneha.m@mail.com', event: 'Swimming Open', role: 'Registration', date: '22 Jul 2026', status: 'Pending' },
  { initials: 'RV', name: 'Rahul Verma', email: 'rahul.v@mail.com', event: 'Cycling Tour', role: 'Logistics', date: '22 Jul 2026', status: 'Active' },
  { initials: 'PD', name: 'Priya Desai', email: 'priya.d@mail.com', event: 'World Athletics', role: 'Media', date: '21 Jul 2026', status: 'Completed' },
  { initials: 'NK', name: 'Nikhil Kulkarni', email: 'nikhil.k@mail.com', event: 'Basketball', role: 'Medical', date: '21 Jul 2026', status: 'Pending' },
  { initials: 'AS', name: 'Ananya Singh', email: 'ananya.s@mail.com', event: 'World Athletics', role: 'Marshal', date: '20 Jul 2026', status: 'Active' },
]

function Dashboard() {
  return (
    <div className="p-6 space-y-5">
      {/* Row 1 */}
      <div className="grid grid-cols-3 gap-5">
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: C.muted, fontFamily: 'Poppins, sans-serif' }}>Total Active Volunteers</p>
          <div className="flex items-end justify-between mt-2">
            <span className="text-4xl font-bold" style={{ color: C.indigo, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>2,840</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ color: '#536B7A', backgroundColor: '#EDF2F5' }}>↑ 78% capacity</span>
          </div>
          <div className="mt-3 h-12">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparkData}>
                <defs><linearGradient id="spark" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#C65A32" stopOpacity={0.3} /><stop offset="95%" stopColor="#C65A32" stopOpacity={0} /></linearGradient></defs>
                <Area type="monotone" dataKey="v" stroke="#C65A32" strokeWidth={2} fill="url(#spark)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-2 font-mono text-xs">
            <span style={{ color: '#C65A32' }}>↑ +214 last 30 days</span>
            <span style={{ color: C.muted }}>Max: 3,600</span>
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: C.muted, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Pending Actions</p>
          <div className="mt-2"><span className="text-4xl font-bold" style={{ color: C.indigo, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>347</span></div>
          <div className="mt-4 space-y-2">
            {[{ label: 'Verification Queue', count: 189 }, { label: 'Docs Pending', count: 158 }].map((item) => (
              <div key={item.label} className="flex justify-between items-center py-2 border-b" style={{ borderColor: C.border }}>
                <span className="text-xs" style={{ color: C.text }}>{item.label}</span>
                <span className="text-sm font-bold font-mono" style={{ color: '#C65A32' }}>{item.count}</span>
              </div>
            ))}
          </div>
          <p className="text-xs mt-3" style={{ color: C.muted }}>Total backlog: 347 items</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: C.muted, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Event Status Overview</p>
          <div className="mt-2">
            <span className="text-4xl font-bold" style={{ color: C.indigo, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>36</span>
            <span className="text-sm ml-1" style={{ color: C.muted }}>total events</span>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="event-status-tile event-status-tile--ongoing rounded-lg p-3 text-center" style={{ backgroundColor: '#EDF2F5' }}>
              <p className="text-2xl font-bold" style={{ color: '#536B7A', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>12</p>
              <p className="text-xs mt-0.5" style={{ color: '#172532', fontWeight: 600 }}>Ongoing</p>
            </div>
            <div className="event-status-tile event-status-tile--upcoming rounded-lg p-3 text-center" style={{ backgroundColor: '#FAF4E8' }}>
              <p className="text-2xl font-bold" style={{ color: '#C8952E', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>18</p>
              <p className="text-xs mt-0.5" style={{ color: '#C8952E', fontWeight: 600 }}>Upcoming</p>
            </div>
          </div>
          <div className="flex justify-between mt-3 text-xs font-semibold">
            <span style={{ color: '#536B7A' }}>33% live</span>
            <span style={{ color: '#C8952E' }}>18 upcoming</span>
          </div>
        </Card>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-3 gap-5">
        <Card className="p-5 flex flex-col">
          <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>30-Day Registration Trend</p>
          <p className="text-xs mt-0.5 mb-3" style={{ color: C.muted }}>Jun 1 – Jul 23, 2026</p>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs><linearGradient id="trend" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.indigo} stopOpacity={0.2} /><stop offset="95%" stopColor={C.indigo} stopOpacity={0} /></linearGradient></defs>
                <XAxis dataKey="date" tick={{ fontSize: 9, fill: C.muted }} interval={2} />
                <YAxis tick={{ fontSize: 9, fill: C.muted }} width={28} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} />
                <Area type="monotone" dataKey="v" stroke={C.indigo} strokeWidth={2} fill="url(#trend)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5 flex flex-col">
          <p className="text-sm font-bold mb-1" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>Volunteer Status</p>
          <p className="text-xs mb-2" style={{ color: C.muted }}>Pipeline breakdown</p>
          <div className="flex-1 flex flex-col justify-between">
            {volStatuses.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                    <span className="text-xs" style={{ color: C.text }}>{s.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>{s.count.toLocaleString()}</span>
                    <span className="text-xs" style={{ color: C.muted, width: 32, textAlign: 'right' }}>{s.pct}%</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full" style={{ backgroundColor: C.border }}>
                  <div className="h-1.5 rounded-full transition-all" style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-bold mb-1" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>Event Status</p>
          <p className="text-xs mb-2" style={{ color: C.muted }}>Events grouped by lifecycle status</p>
          <div className="relative flex justify-center">
            <PieChart width={160} height={160}>
              <Pie data={donutData} cx={75} cy={75} innerRadius={48} outerRadius={72} paddingAngle={2} dataKey="value" stroke="none">
                {donutData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>{donutTotal}</span>
              <span className="text-xs" style={{ color: C.muted }}>events</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
            {donutData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                <span className="text-xs truncate" style={{ color: C.text }}>{d.name}</span>
                <span className="text-xs font-semibold ml-auto" style={{ color: C.indigo }}>{d.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 3 — Recent Activity full width */}
      <Card className="p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>Recent Activity</p>
            <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>Latest volunteer registrations and updates</p>
          </div>
          <button className="text-xs font-semibold" style={{ color: C.orange, fontFamily: 'Poppins, sans-serif' }}>View all →</button>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr style={{ borderBottom: '2px solid #F3F4F6' }}>
              {['Volunteer', 'Event', 'Role', 'Reg. Date', 'Status', 'Action'].map((h) => (
                <th key={h} className="pb-2 pr-4 text-xs font-bold uppercase tracking-wide" style={{ color: '#9CA3AF', fontFamily: 'Poppins, sans-serif' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activities.map((a, i) => (
              <tr key={a.email} style={{ backgroundColor: i % 2 === 1 ? C.bg : 'transparent' }}>
                <td className="py-2.5 pr-4">
                  <div className="flex items-center gap-2.5">
                    <Avatar initials={a.initials} size={30} />
                    <div>
                      <p className="text-xs font-semibold" style={{ color: C.indigo }}>{a.name}</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>{a.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-2.5 pr-4"><span className="text-xs" style={{ color: '#374151' }}>{a.event}</span></td>
                <td className="py-2.5 pr-4"><span className="text-xs" style={{ color: '#374151' }}>{a.role}</span></td>
                <td className="py-2.5 pr-4"><span className="text-xs" style={{ color: '#374151' }}>{a.date}</span></td>
                <td className="py-2.5 pr-4"><StatusBadge status={a.status} /></td>
                <td className="py-2.5">
                  {a.status === 'Pending'
                    ? <button className="text-xs font-semibold px-3 py-1 rounded" style={{ backgroundColor: C.indigo, color: C.white }}>Verify</button>
                    : <button className="text-xs px-3 py-1 rounded border" style={{ borderColor: C.indigo, color: C.indigo }}>View</button>
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [isDark, setIsDark] = useState(false)
  const theme = useMemo(() => createTheme({
    palette: {
      mode: isDark ? 'dark' : 'light',
      primary: { main: '#C65A32' }, // Burnt Orange
      secondary: { main: '#536B7A' }, // Slate Blue
      background: { default: isDark ? '#101B24' : '#F3F0E8', paper: isDark ? '#1D2E3E' : '#FFFFFF' },
      text: {
        primary: isDark ? '#F3F0E8' : '#172532',
        secondary: isDark ? '#B8B8B2' : '#536B7A',
      },
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      h1: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 },
      h2: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 },
      h3: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 },
      button: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 },
    },
  }), [isDark])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className={`app-shell${isDark ? ' dark-mode' : ''}`} style={{ minHeight: '100vh', backgroundColor: isDark ? '#101B24' : '#F3F0E8' }}>
        <Sidebar active={activeNav} onSelect={setActiveNav} />
        <Header id={activeNav} isDark={isDark} onToggleTheme={() => setIsDark((value) => !value)} />
        <main className="app-main" style={{ marginLeft: 240, paddingTop: 64, minHeight: '100vh' }}>
          <Screen id={activeNav} />
        </main>
      </div>
    </ThemeProvider>
  )
}
