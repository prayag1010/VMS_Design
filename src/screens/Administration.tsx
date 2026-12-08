import { useState } from 'react'
import {
  Card, StatusBadge, Avatar, PageHeader, PrimaryBtn, AccentBtn,
  DataTable, Section, C, ColDef,
} from '../components/shared'

// ─── Users ─────────────────────────────────────────────────────────────────────
export function AdminUsers() {
  const rows: Record<string, unknown>[] = [
    { initials: 'SA', name: 'Super Admin', email: 'admin@kridanex.in', role: 'Super Admin', lastLogin: '23 Jul 2026 09:00', status: 'Active' },
    { initials: 'EM', name: 'Event Manager', email: 'events@kridanex.in', role: 'Event Manager', lastLogin: '22 Jul 2026 15:30', status: 'Active' },
    { initials: 'VC', name: 'Vol Coordinator', email: 'volunteers@kridanex.in', role: 'Coordinator', lastLogin: '21 Jul 2026 11:00', status: 'Active' },
    { initials: 'FO', name: 'Finance Officer', email: 'finance@kridanex.in', role: 'Finance', lastLogin: '19 Jul 2026 09:15', status: 'Active' },
    { initials: 'RO', name: 'Reports Only', email: 'reports@kridanex.in', role: 'Viewer', lastLogin: '10 Jul 2026 14:00', status: 'Pending' },
  ]
  const cols: ColDef[] = [
    {
      key: 'name', label: 'User',
      render: (_, r) => (
        <div className="flex items-center gap-2.5">
          <Avatar initials={r.initials as string} size={30} />
          <div>
            <p className="text-xs font-semibold" style={{ color: C.indigo }}>{r.name as string}</p>
            <p className="text-xs" style={{ color: C.muted }}>{r.email as string}</p>
          </div>
        </div>
      ),
    },
    { key: 'role', label: 'Role' },
    { key: 'lastLogin', label: 'Last Login' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: () => (
        <div className="flex gap-1.5">
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>Edit</button>
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#FEE2E2', color: '#991B1B' }}>Deactivate</button>
        </div>
      ),
    },
  ]
  return (
    <Section>
      <PageHeader title="Users" subtitle="System user accounts" actions={<AccentBtn small>+ Invite User</AccentBtn>} />
      <Card className="p-5">
        <DataTable cols={cols} rows={rows} />
      </Card>
    </Section>
  )
}

// ─── Master Data ───────────────────────────────────────────────────────────────
export function MasterData() {
  const categories = [
    { name: 'Sports / Categories', count: 15, items: ['Athletics', 'Swimming', 'Cycling', 'Basketball', 'Kabaddi'] },
    { name: 'Volunteer Roles', count: 12, items: ['Marshal', 'Medical', 'Logistics', 'Registration', 'Media', 'Transport'] },
    { name: 'Cities', count: 48, items: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad'] },
    { name: 'Document Types', count: 8, items: ['Aadhaar', 'Passport', 'Driving License', 'Voter ID', 'PAN'] },
    { name: 'T-Shirt Sizes', count: 5, items: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
    { name: 'Event Types', count: 6, items: ['National', 'State', 'District', 'International', 'Exhibition'] },
  ]
  return (
    <Section>
      <PageHeader title="Master Data" subtitle="Manage lookup tables and reference data" />
      <div className="grid grid-cols-3 gap-4">
        {categories.map((cat) => (
          <Card key={cat.name} className="p-5">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{cat.name}</p>
                <p className="text-xs mt-0.5" style={{ color: C.muted }}>{cat.count} entries</p>
              </div>
              <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>+ Add</button>
            </div>
            <div className="space-y-1">
              {cat.items.slice(0, 4).map((item) => (
                <div key={item} className="flex justify-between items-center px-2 py-1.5 rounded" style={{ backgroundColor: C.bg }}>
                  <span className="text-xs" style={{ color: C.text }}>{item}</span>
                  <div className="flex gap-1">
                    <button className="text-xs px-1.5 py-0.5 rounded" style={{ color: C.muted }}>✎</button>
                    <button className="text-xs px-1.5 py-0.5 rounded" style={{ color: '#EF4444' }}>✕</button>
                  </div>
                </div>
              ))}
              {cat.count > 4 && (
                <button className="text-xs w-full text-center py-1" style={{ color: C.orange }}>
                  View all {cat.count} →
                </button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}

// ─── Roles ─────────────────────────────────────────────────────────────────────
export function AdminRoles() {
  const rows: Record<string, unknown>[] = [
    { id: 'ROL-001', name: 'Super Admin', users: 1, permissions: 'Full Access', description: 'Unrestricted system access', status: 'Active' },
    { id: 'ROL-002', name: 'Event Manager', users: 3, permissions: 'Events, Volunteers, Reports', description: 'Manage events and volunteers', status: 'Active' },
    { id: 'ROL-003', name: 'Coordinator', users: 8, permissions: 'Volunteers, Attendance', description: 'Day-to-day volunteer coordination', status: 'Active' },
    { id: 'ROL-004', name: 'Finance Officer', users: 2, permissions: 'Payments, Reports', description: 'Manage payments and financial reports', status: 'Active' },
    { id: 'ROL-005', name: 'Viewer', users: 5, permissions: 'Read Only', description: 'View-only access to reports', status: 'Active' },
  ]
  const cols: ColDef[] = [
    { key: 'id', label: 'ID', width: '90px' },
    { key: 'name', label: 'Role Name' },
    { key: 'users', label: 'Users Assigned' },
    { key: 'permissions', label: 'Permissions Summary' },
    { key: 'description', label: 'Description' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: () => (
        <div className="flex gap-1.5">
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>Edit</button>
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}>Permissions</button>
        </div>
      ),
    },
  ]
  return (
    <Section>
      <PageHeader title="Roles" subtitle="System role definitions" actions={<PrimaryBtn small>+ Add Role</PrimaryBtn>} />
      <Card className="p-5">
        <DataTable cols={cols} rows={rows} />
      </Card>
    </Section>
  )
}

// ─── Permissions ───────────────────────────────────────────────────────────────
const MODULES = [
  { module: 'Dashboard', actions: ['View'] },
  { module: 'Volunteers', actions: ['View', 'Create', 'Edit', 'Delete', 'Export'] },
  { module: 'Events', actions: ['View', 'Create', 'Edit', 'Delete', 'Publish'] },
  { module: 'Assignments', actions: ['View', 'Create', 'Edit', 'Approve'] },
  { module: 'Attendance', actions: ['View', 'Mark', 'Export'] },
  { module: 'Payments', actions: ['View', 'Create', 'Approve', 'Export'] },
  { module: 'Reports', actions: ['View', 'Export'] },
  { module: 'Administration', actions: ['View', 'Create', 'Edit', 'Delete'] },
]

export function AdminPermissions() {
  return (
    <Section>
      <PageHeader title="Permissions" subtitle="Module-level permission definitions" actions={<PrimaryBtn small>Save Changes</PrimaryBtn>} />
      <Card className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr style={{ borderBottom: `2px solid ${C.border}` }}>
                <th className="pb-2 pr-6 font-bold uppercase tracking-wide" style={{ color: C.muted, fontFamily: 'Plus Jakarta Sans, sans-serif', minWidth: 140 }}>Module</th>
                {['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export', 'Publish', 'Mark'].map((a) => (
                  <th key={a} className="pb-2 px-3 font-bold uppercase tracking-wide text-center" style={{ color: C.muted, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{a}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODULES.map((m, i) => (
                <tr key={m.module} style={{ backgroundColor: i % 2 === 1 ? C.bg : C.white }}>
                  <td className="py-3 pr-6 font-semibold" style={{ color: C.indigo }}>{m.module}</td>
                  {['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export', 'Publish', 'Mark'].map((a) => (
                    <td key={a} className="py-3 px-3 text-center">
                      {m.actions.includes(a) ? (
                        <input type="checkbox" defaultChecked className="rounded" />
                      ) : (
                        <span style={{ color: C.border }}>—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Section>
  )
}

// ─── Role Permissions ──────────────────────────────────────────────────────────
export function RolePermissions() {
  const [selectedRole, setSelectedRole] = useState('Super Admin')
  const roles = ['Super Admin', 'Event Manager', 'Coordinator', 'Finance Officer', 'Viewer']
  const rolePerms: Record<string, Record<string, string[]>> = {
    'Super Admin': Object.fromEntries(MODULES.map((m) => [m.module, m.actions])),
    'Event Manager': { Dashboard: ['View'], Volunteers: ['View', 'Create', 'Edit'], Events: ['View', 'Create', 'Edit', 'Publish'], Assignments: ['View', 'Create'], Attendance: ['View'], Payments: [], Reports: ['View', 'Export'], Administration: [] },
    'Coordinator': { Dashboard: ['View'], Volunteers: ['View', 'Edit'], Events: ['View'], Assignments: ['View'], Attendance: ['View', 'Mark'], Payments: [], Reports: ['View'], Administration: [] },
    'Finance Officer': { Dashboard: ['View'], Volunteers: [], Events: [], Assignments: [], Attendance: [], Payments: ['View', 'Create', 'Approve', 'Export'], Reports: ['View', 'Export'], Administration: [] },
    'Viewer': { Dashboard: ['View'], Volunteers: ['View'], Events: ['View'], Assignments: ['View'], Attendance: ['View'], Payments: [], Reports: ['View', 'Export'], Administration: [] },
  }

  const perms = rolePerms[selectedRole] ?? {}

  return (
    <Section>
      <PageHeader title="Role Permissions" subtitle="Assign permissions per role" actions={<AccentBtn small>Save Changes</AccentBtn>} />
      <div className="flex gap-5">
        <Card className="p-4" style={{ width: 180, flexShrink: 0 }}>
          <p className="text-xs font-bold mb-3" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Roles</p>
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRole(r)}
              className="w-full text-left px-3 py-2 rounded text-xs transition-colors mb-1"
              style={{
                backgroundColor: selectedRole === r ? C.indigo : 'transparent',
                color: selectedRole === r ? C.white : C.text,
                fontWeight: selectedRole === r ? 600 : 400,
              }}
            >
              {r}
            </button>
          ))}
        </Card>
        <Card className="flex-1 p-5">
          <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Permissions for: <span style={{ color: C.orange }}>{selectedRole}</span>
          </p>
          <div className="space-y-3">
            {MODULES.map((m) => {
              const granted = perms[m.module] ?? []
              return (
                <div key={m.module} className="p-3 rounded-lg" style={{ border: `1px solid ${C.border}` }}>
                  <p className="text-xs font-bold mb-2" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{m.module}</p>
                  <div className="flex flex-wrap gap-2">
                    {m.actions.map((a) => (
                      <label key={a} className="flex items-center gap-1.5 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={granted.includes(a)}
                          className="rounded"
                        />
                        <span style={{ color: C.text }}>{a}</span>
                      </label>
                    ))}
                    {granted.length === 0 && (
                      <span className="text-xs" style={{ color: C.muted }}>No access</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </Section>
  )
}
