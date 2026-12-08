import { useState } from 'react'
import {
  Card, StatusBadge, PageHeader, PrimaryBtn, AccentBtn, GhostBtn,
  FilterBar, DataTable, Section, C, ColDef,
} from '../components/shared'

// ─── Generic table screens ─────────────────────────────────────────────────────
function TableScreen({ title, subtitle, createLabel, cols, rows, showFilter }: {
  title: string; subtitle: string; createLabel: string
  cols: ColDef[]; rows: Record<string, unknown>[]
  showFilter?: boolean
}) {
  return (
    <Section>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={<AccentBtn small>{createLabel}</AccentBtn>}
      />
      {showFilter && <FilterBar filters={['All Status', 'Date Range']} onExport />}
      <Card className="p-5">
        <DataTable cols={cols} rows={rows} />
      </Card>
    </Section>
  )
}

// ─── Stipend Rules ─────────────────────────────────────────────────────────────
export function StipendRules() {
  const rows: Record<string, unknown>[] = [
    { id: 'STI-001', name: 'Standard Daily Rate', amount: '₹ 500/day', event: 'All Events', role: 'All Roles', status: 'Active' },
    { id: 'STI-002', name: 'Lead Marshal Premium', amount: '₹ 750/day', event: 'World Athletics', role: 'Lead Marshal', status: 'Active' },
    { id: 'STI-003', name: 'Medical Specialist Rate', amount: '₹ 1,200/day', event: 'All Events', role: 'Medical', status: 'Active' },
    { id: 'STI-004', name: 'Night Shift Allowance', amount: '₹ 200/shift', event: 'All Events', role: 'All Roles', status: 'Draft' },
  ]
  const cols: ColDef[] = [
    { key: 'id', label: 'Rule ID', width: '90px' },
    { key: 'name', label: 'Rule Name' },
    { key: 'amount', label: 'Amount' },
    { key: 'event', label: 'Applies To Event' },
    { key: 'role', label: 'Applies To Role' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: () => (
        <div className="flex gap-1.5">
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>Edit</button>
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#FEE2E2', color: '#991B1B' }}>Delete</button>
        </div>
      ),
    },
  ]
  return <TableScreen title="Stipend Rules" subtitle="Manage volunteer daily/shift stipend rules" createLabel="+ Create Rule" cols={cols} rows={rows} />
}

// ─── Allowance Types ───────────────────────────────────────────────────────────
export function AllowanceTypes() {
  const rows: Record<string, unknown>[] = [
    { id: 'ALT-001', name: 'Travel Reimbursement', category: 'Transport', taxable: 'No', status: 'Active' },
    { id: 'ALT-002', name: 'Meal Allowance', category: 'Food', taxable: 'No', status: 'Active' },
    { id: 'ALT-003', name: 'Accommodation', category: 'Stay', taxable: 'Yes', status: 'Active' },
    { id: 'ALT-004', name: 'Equipment Deposit', category: 'Equipment', taxable: 'No', status: 'Draft' },
  ]
  const cols: ColDef[] = [
    { key: 'id', label: 'ID', width: '90px' },
    { key: 'name', label: 'Type Name' },
    { key: 'category', label: 'Category' },
    { key: 'taxable', label: 'Taxable' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: () => (
        <div className="flex gap-1.5">
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>Edit</button>
        </div>
      ),
    },
  ]
  return <TableScreen title="Allowance Types" subtitle="Define allowance categories" createLabel="+ Add Type" cols={cols} rows={rows} />
}

// ─── Allowance Rules ───────────────────────────────────────────────────────────
export function AllowanceRules() {
  const rows: Record<string, unknown>[] = [
    { id: 'ALR-001', type: 'Travel Reimbursement', amount: '₹ 150/day', event: 'World Athletics', cap: '₹ 750', status: 'Active' },
    { id: 'ALR-002', type: 'Meal Allowance', amount: '₹ 200/day', event: 'All Events', cap: 'None', status: 'Active' },
    { id: 'ALR-003', type: 'Accommodation', amount: '₹ 800/night', event: 'World Athletics', cap: '₹ 4,000', status: 'Active' },
  ]
  const cols: ColDef[] = [
    { key: 'id', label: 'ID', width: '90px' },
    { key: 'type', label: 'Allowance Type' },
    { key: 'amount', label: 'Amount' },
    { key: 'event', label: 'Event' },
    { key: 'cap', label: 'Max Cap' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: () => (
        <div className="flex gap-1.5">
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>Edit</button>
        </div>
      ),
    },
  ]
  return <TableScreen title="Allowance Rules" subtitle="Configure allowance limits and eligibility" createLabel="+ Create Rule" cols={cols} rows={rows} />
}

// ─── Payout Batches ────────────────────────────────────────────────────────────
export function PayoutBatches() {
  const rows: Record<string, unknown>[] = [
    { id: 'PAY-001', event: 'World Athletics', period: '15–20 Aug 2026', volunteers: 420, total: '₹ 6,30,000', status: 'Approved', processed: '22 Aug 2026' },
    { id: 'PAY-002', event: 'Swimming Open', period: '5–8 Sep 2026', volunteers: 180, total: '₹ 2,52,000', status: 'Pending', processed: '—' },
    { id: 'PAY-003', event: 'Cycling Tour', period: '12 Sep 2026', volunteers: 95, total: '₹ 47,500', status: 'Draft', processed: '—' },
  ]
  const cols: ColDef[] = [
    { key: 'id', label: 'Batch ID', width: '90px' },
    { key: 'event', label: 'Event' },
    { key: 'period', label: 'Period' },
    { key: 'volunteers', label: 'Volunteers' },
    { key: 'total', label: 'Total Amount' },
    { key: 'processed', label: 'Processed On' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: (_, r) => (
        <div className="flex gap-1.5">
          {r.status === 'Pending' && (
            <button className="text-xs px-2 py-1 rounded font-semibold" style={{ backgroundColor: '#D1FAE5', color: '#065F46' }}>Approve</button>
          )}
          <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>View</button>
        </div>
      ),
    },
  ]
  return (
    <Section>
      <PageHeader
        title="Payout Batches"
        subtitle="Manage bulk volunteer payouts"
        actions={
          <>
            <AccentBtn small>+ Create Batch</AccentBtn>
          </>
        }
      />
      <Card className="p-5">
        <DataTable cols={cols} rows={rows} />
      </Card>
    </Section>
  )
}

// ─── Payment History ───────────────────────────────────────────────────────────
export function PaymentHistory() {
  const rows: Record<string, unknown>[] = [
    { id: 'TXN-001', volunteer: 'Arjun Kumar', event: 'World Athletics', type: 'Stipend', amount: '₹ 2,500', date: '22 Aug 2026', status: 'Paid' },
    { id: 'TXN-002', volunteer: 'Priya Desai', event: 'World Athletics', type: 'Allowance', amount: '₹ 1,200', date: '22 Aug 2026', status: 'Paid' },
    { id: 'TXN-003', volunteer: 'Sneha Mehta', event: 'Swimming Open', type: 'Stipend', amount: '₹ 1,500', date: '—', status: 'Processing' },
    { id: 'TXN-004', volunteer: 'Rahul Verma', event: 'Cycling Tour', type: 'Stipend', amount: '₹ 500', date: '—', status: 'Pending' },
    { id: 'TXN-005', volunteer: 'Deepak Nair', event: 'World Athletics', type: 'Stipend', amount: '₹ 2,500', date: '—', status: 'Failed' },
  ]
  const cols: ColDef[] = [
    { key: 'id', label: 'Txn ID', width: '90px' },
    { key: 'volunteer', label: 'Volunteer' },
    { key: 'event', label: 'Event' },
    { key: 'type', label: 'Type' },
    { key: 'amount', label: 'Amount' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
  ]
  return (
    <Section>
      <PageHeader title="Payment History" subtitle="All volunteer payment transactions" actions={<GhostBtn small>↓ Export</GhostBtn>} />
      <FilterBar filters={['All Events', 'All Types', 'All Status', 'Date Range']} onExport />
      <Card className="p-5">
        <DataTable cols={cols} rows={rows} />
      </Card>
    </Section>
  )
}

// ─── TDS Certificates ─────────────────────────────────────────────────────────
export function TDSCertificates() {
  const rows: Record<string, unknown>[] = [
    { id: 'TDS-001', volunteer: 'Arjun Kumar', fy: '2026–27', taxable: '₹ 25,000', tds: '₹ 2,500', status: 'Generated' },
    { id: 'TDS-002', volunteer: 'Priya Desai', fy: '2026–27', taxable: '₹ 18,000', tds: '₹ 1,800', status: 'Generated' },
    { id: 'TDS-003', volunteer: 'Sneha Mehta', fy: '2026–27', taxable: '₹ 8,000', tds: '₹ 0', status: 'Pending' },
  ]
  const cols: ColDef[] = [
    { key: 'id', label: 'Cert ID', width: '90px' },
    { key: 'volunteer', label: 'Volunteer' },
    { key: 'fy', label: 'Financial Year' },
    { key: 'taxable', label: 'Taxable Amount' },
    { key: 'tds', label: 'TDS Deducted' },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: 'Actions',
      render: (_, r) => (
        <div className="flex gap-1.5">
          {r.status === 'Pending'
            ? <button className="text-xs px-2 py-1 rounded font-semibold" style={{ backgroundColor: C.indigo, color: C.white }}>Generate</button>
            : <button className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>↓ Download</button>
          }
        </div>
      ),
    },
  ]
  return <TableScreen title="TDS Certificates" subtitle="Form 16A / TDS certificate management" createLabel="Generate All" cols={cols} rows={rows} />
}

// ─── Gateway Settings ─────────────────────────────────────────────────────────
export function GatewaySettings() {
  const [sandbox, setSandbox] = useState(true)
  return (
    <Section>
      <PageHeader title="Gateway Settings" subtitle="Configure payment gateway integration" />
      <Card className="p-6 max-w-2xl">
        <div className="mb-6 pb-5" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Environment Mode</p>
              <p className="text-xs mt-0.5" style={{ color: C.muted }}>Switch between sandbox testing and live payments</p>
            </div>
            <button
              onClick={() => setSandbox(!sandbox)}
              className="relative w-12 h-6 rounded-full transition-colors"
              style={{ backgroundColor: sandbox ? C.orange : '#10B981' }}
            >
              <span
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform"
                style={{ transform: sandbox ? 'translateX(2px)' : 'translateX(26px)' }}
              />
            </button>
          </div>
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: sandbox ? '#FEF3C7' : '#D1FAE5', color: sandbox ? '#92400E' : '#065F46' }}
          >
            {sandbox ? '⚠ Sandbox Mode' : '✓ Live Mode'}
          </span>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Gateway Provider', type: 'select' as const },
            { label: 'Merchant ID', mask: false },
            { label: 'API Key', mask: true },
            { label: 'API Secret', mask: true },
            { label: 'Webhook URL', mask: false },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{f.label}</label>
              {f.type === 'select' ? (
                <select className="w-full text-xs rounded px-3 py-2 outline-none" style={{ border: `1px solid ${C.border}` }}>
                  <option>Razorpay</option>
                  <option>PayU</option>
                  <option>Paytm Business</option>
                </select>
              ) : (
                <input
                  type={f.mask ? 'password' : 'text'}
                  placeholder={f.mask ? '••••••••••••••••••••' : f.label}
                  className="w-full text-xs rounded px-3 py-2 outline-none"
                  style={{ border: `1px solid ${C.border}` }}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-6 pt-5" style={{ borderTop: `1px solid ${C.border}` }}>
          <PrimaryBtn>Save Settings</PrimaryBtn>
          <GhostBtn>Test Connection</GhostBtn>
        </div>
      </Card>
    </Section>
  )
}
