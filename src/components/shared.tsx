import React, { useState } from 'react'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'

// ─── Design tokens (AMC Infra v4) ────────────────────────────────────────────
export const C = {
  indigo: 'var(--indigo)', // Midnight #172532
  electricIndigo: '#C65A32', // Burnt Orange
  auroraTeal: '#536B7A', // Slate Blue
  softViolet: '#C8952E', // Ochre
  skyBlue: '#536B7A', // Slate Blue
  rose: '#C65A32', // Burnt Orange
  orange: 'var(--brand-primary)', // Burnt Orange #C65A32
  bg: 'var(--bg)', // #F3F0E8 Warm Chalk
  white: 'var(--surface)', // #FFFFFF Clean White
  surfaceSubtle: 'var(--surface-subtle)', // #EBE7DC
  textPrimary: 'var(--text-primary)', // #172532
  border: 'var(--border)', // #D6D6CE
  borderSubtle: 'var(--border-subtle)', // #E7E7E0
  muted: 'var(--muted)', // #536B7A
  textLight: 'var(--text-light)', // #888A85
  text: 'var(--text)',
}

const fieldSx = {
  '& .MuiInputBase-root': {
    backgroundColor: C.white,
    fontSize: 12,
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    borderRadius: '8px',
    borderColor: C.border,
  },
  '& .MuiInputLabel-root': {
    fontSize: 12,
    fontWeight: 600,
    color: '#536B7A',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
  },
  '& .MuiOutlinedInput-notchedOutline': { borderColor: C.border },
  '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#C65A32' },
  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#C65A32',
    borderWidth: 2,
    boxShadow: '0 0 0 4px rgba(198, 90, 50, 0.12)',
  },
  '& .MuiInputLabel-root.Mui-focused': { color: '#C65A32' },
}

// ─── Status badge ───────────────────────────────────────────────────────────
const statusMap: Record<string, { bg: string; text: string }> = {
  Active:              { bg: '#EDF2F5', text: '#536B7A' }, // Slate Tint
  Pending:             { bg: '#FAF4E8', text: '#C8952E' }, // Ochre Tint
  Completed:           { bg: '#EDF2F5', text: '#172532' }, // Slate / Midnight
  Live:                { bg: '#FAEDE8', text: '#C65A32' }, // Burnt Orange Tint
  Upcoming:            { bg: '#EDF2F5', text: '#536B7A' }, // Slate Tint
  Verified:            { bg: '#EDF2F5', text: '#172532' },
  Approved:            { bg: '#EDF2F5', text: '#536B7A' },
  Rejected:            { bg: '#FAEDE8', text: '#8E3719' }, // Active/Pressed Burnt Orange
  Draft:               { bg: '#EBE7DC', text: '#536B7A' },
  Published:           { bg: '#FAEDE8', text: '#C65A32' },
  'Under Review':      { bg: '#FAF4E8', text: '#C8952E' }, // Ochre Tint
  Registered:          { bg: '#EDF2F5', text: '#536B7A' },
  Open:                { bg: '#FAEDE8', text: '#C65A32' },
  Closed:              { bg: '#EBE7DC', text: '#888A85' },
  Generated:           { bg: '#FAF4E8', text: '#C8952E' },
  Partial:             { bg: '#FAF4E8', text: '#C8952E' },
  Sent:                { bg: '#EDF2F5', text: '#536B7A' },
  Failed:              { bg: '#FAEDE8', text: '#8E3719' },
  Scheduled:           { bg: '#EDF2F5', text: '#536B7A' },
  Processing:          { bg: '#FAF4E8', text: '#C8952E' },
  Paid:                { bg: '#EDF2F5', text: '#172532' },
  Cancelled:           { bg: '#EBE7DC', text: '#888A85' },
  Postponed:           { bg: '#FAF4E8', text: '#C8952E' },
  Assigned:            { bg: '#FAEDE8', text: '#C65A32' },
  Unassigned:          { bg: '#EBE7DC', text: '#888A85' },
  Filled:              { bg: '#EDF2F5', text: '#172532' },
  'In Progress':       { bg: '#FAEDE8', text: '#C65A32' },
  Present:             { bg: '#EDF2F5', text: '#172532' },
  Absent:              { bg: '#FAEDE8', text: '#8E3719' },
  Late:                { bg: '#FAF4E8', text: '#C8952E' },
}

export function StatusBadge({ status }: { status: string }) {
  const s = statusMap[status] ?? { bg: '#F1F4FA', text: '#667085' }
  return (
    <span
      style={{ backgroundColor: s.bg, color: s.text, fontFamily: 'Nunito, sans-serif' }}
      className="text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap border border-black/5"
    >
      {status}
    </span>
  )
}

// ─── Avatar ─────────────────────────────────────────────────────────────────
export function Avatar({ initials, size = 32 }: { initials: string; size?: number }) {
  const colors = ['#172532', '#C65A32', '#536B7A', '#C8952E', '#AF4D29']
  const idx = (initials.charCodeAt(0) + (initials.charCodeAt(1) || 0)) % colors.length
  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: colors[idx],
        fontSize: size * 0.35,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
      className="rounded-full flex items-center justify-center text-white font-bold shrink-0 select-none shadow-sm"
    >
      {initials}
    </div>
  )
}

// ─── Card ────────────────────────────────────────────────────────────────────
export function Card({ children, className = '', style = {}, onClick }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; onClick?: () => void }) {
  return (
    <div
      className={`glass-card bg-white rounded-lg ${className}`}
      style={{ ...style }}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

// ─── Page header ─────────────────────────────────────────────────────────────
export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div>
        <h2 className="text-lg font-bold" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>
          {title}
        </h2>
        {subtitle && <p className="text-xs mt-0.5" style={{ color: C.muted }}>{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

// ─── Buttons ─────────────────────────────────────────────────────────────────
export function PrimaryBtn({ children, onClick, small, disabled }: { children: React.ReactNode; onClick?: () => void; small?: boolean; disabled?: boolean }) {
  return (
    <Button
      variant="contained"
      onClick={onClick}
      disabled={disabled}
      size={small ? 'small' : 'medium'}
      sx={{
        bgcolor: '#C65A32',
        color: '#FFFFFF',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 600,
        textTransform: 'none',
        borderRadius: '8px',
        boxShadow: '0 4px 14px rgba(198, 90, 50, 0.24)',
        '&:hover': {
          bgcolor: '#AF4D29',
          boxShadow: '0 8px 20px rgba(175, 77, 41, 0.32)',
        },
        '&:active': { bgcolor: '#8E3719' },
      }}
    >
      {children}
    </Button>
  )
}

export function AccentBtn({ children, onClick, small, disabled }: { children: React.ReactNode; onClick?: () => void; small?: boolean; disabled?: boolean }) {
  return (
    <Button
      variant="contained"
      onClick={onClick}
      disabled={disabled}
      size={small ? 'small' : 'medium'}
      sx={{
        bgcolor: '#536B7A',
        color: '#FFFFFF',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 600,
        textTransform: 'none',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(83, 107, 122, 0.22)',
        '&:hover': { bgcolor: '#172532' },
      }}
    >
      {children}
    </Button>
  )
}

export function GhostBtn({ children, onClick, small, disabled }: { children: React.ReactNode; onClick?: () => void; small?: boolean; disabled?: boolean }) {
  return (
    <Button
      variant="outlined"
      onClick={onClick}
      disabled={disabled}
      size={small ? 'small' : 'medium'}
      sx={{
        borderColor: '#D6D6CE',
        color: '#172532',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 600,
        textTransform: 'none',
        borderRadius: '8px',
        '&:hover': { borderColor: '#C65A32', bgcolor: '#FAEDE8', color: '#C65A32' },
      }}
    >
      {children}
    </Button>
  )
}

// ─── Filter bar ───────────────────────────────────────────────────────────────
export function FilterBar({ filters, onExport }: { filters: string[]; onExport?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-5 flex-wrap">
      {filters.map((f) => (
        <TextField
          key={f}
          select
          defaultValue={f}
          size="small"
          aria-label={f}
          sx={{ minWidth: 145, ...fieldSx }}
        >
          <MenuItem value={f}>{f}</MenuItem>
        </TextField>
      ))}
      <div
        className="flex items-center gap-2 rounded px-3 py-2 text-xs flex-1 min-w-48"
        style={{ border: `1px solid ${C.border}`, backgroundColor: C.white }}
      >
        <span style={{ color: C.muted }}>🔍</span>
        <input type="text" placeholder="Search…" className="bg-transparent outline-none w-full text-xs" style={{ color: C.textPrimary }} />
      </div>
      <PrimaryBtn small>Apply</PrimaryBtn>
      <GhostBtn small>Reset</GhostBtn>
      {onExport && (
        <button
          className="flex items-center gap-1.5 text-xs px-3 py-2 rounded border"
          style={{ borderColor: C.border, color: C.text }}
        >
          ↓ Export
        </button>
      )}
    </div>
  )
}

// ─── KPI card ─────────────────────────────────────────────────────────────────
export function KpiCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color?: string }) {
  return (
    <Card className="p-5">
      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.muted, fontFamily: 'Poppins, sans-serif' }}>
        {label}
      </p>
      <p className="text-3xl font-bold mt-1" style={{ color: color ?? C.indigo, fontFamily: 'Poppins, sans-serif' }}>
        {value}
      </p>
      {sub && <p className="text-xs mt-1" style={{ color: C.muted }}>{sub}</p>}
    </Card>
  )
}

// ─── Progress stepper ─────────────────────────────────────────────────────────
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center mb-8">
      {steps.map((step, i) => (
        <React.Fragment key={step}>
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
              style={{
                backgroundColor: i < current ? '#20AFA5' : i === current ? '#536DFE' : '#DCE3EF',
                color: i <= current ? '#FFFFFF' : '#667085',
                fontFamily: 'Poppins, sans-serif',
                boxShadow: i === current ? '0 0 0 4px rgba(83, 109, 254, 0.15)' : 'none',
              }}
            >
              {i < current ? '✓' : i + 1}
            </div>
            <span
              className="text-xs font-semibold hidden sm:block"
              style={{ color: i === current ? '#536DFE' : '#667085', fontFamily: 'Poppins, sans-serif' }}
            >
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className="flex-1 h-0.5 mx-2"
              style={{ backgroundColor: i < current ? '#20AFA5' : '#DCE3EF' }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

// ─── Form field ───────────────────────────────────────────────────────────────
export function FormField({ label, type = 'text', placeholder, required }: { label: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>
        {label}{required && <span style={{ color: C.orange }}> *</span>}
      </label>
      {type === 'textarea' ? (
        <TextField
          multiline
          minRows={3}
          placeholder={placeholder}
          fullWidth
          size="small"
          sx={fieldSx}
        />
      ) : type === 'select' ? (
        <TextField select defaultValue="" fullWidth size="small" sx={fieldSx}>
          <MenuItem value="">Select {label}</MenuItem>
        </TextField>
      ) : (
        <TextField
          type={type}
          placeholder={placeholder}
          fullWidth
          size="small"
          sx={fieldSx}
        />
      )}
    </div>
  )
}

// ─── Form section ─────────────────────────────────────────────────────────────
export function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold mb-4 pb-2 border-b" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif', borderColor: C.border }}>
        {title}
      </h3>
      <div className="grid grid-cols-2 gap-4">{children}</div>
    </div>
  )
}

// ─── Table ────────────────────────────────────────────────────────────────────
export interface ColDef {
  key: string
  label: string
  render?: (val: unknown, row: Record<string, unknown>) => React.ReactNode
  width?: string
}

export function DataTable({
  cols,
  rows,
  selectable,
  onRowClick,
}: {
  cols: ColDef[]
  rows: Record<string, unknown>[]
  selectable?: boolean
  onRowClick?: (row: Record<string, unknown>) => void
}) {
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const toggle = (i: number) =>
    setSelected((prev) => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n })

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  const sorted = [...rows].sort((a, b) => {
    if (!sortKey) return 0
    const av = a[sortKey] as string, bv = b[sortKey] as string
    return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
  })

  return (
    <div className="overflow-x-auto">
      {selectable && selected.size > 0 && (
        <div className="flex items-center gap-3 mb-3 px-4 py-2 rounded-lg text-xs" style={{ backgroundColor: '#EFF6FF', color: C.indigo }}>
          <span className="font-semibold">{selected.size} selected</span>
          <span className="opacity-40">|</span>
          <button className="font-semibold hover:underline">Approve</button>
          <button className="font-semibold hover:underline">Reject</button>
          <button className="font-semibold hover:underline" style={{ color: '#EF4444' }}>Delete</button>
          <button className="ml-auto opacity-60" onClick={() => setSelected(new Set())}>✕ Clear</button>
        </div>
      )}
      <table className="w-full text-left">
        <thead>
          <tr style={{ borderBottom: `2px solid ${C.border}` }}>
            {selectable && (
              <th className="pb-2 pr-3 w-8">
                <input
                  type="checkbox"
                  onChange={(e) => setSelected(e.target.checked ? new Set(rows.map((_, i) => i)) : new Set())}
                  checked={selected.size === rows.length && rows.length > 0}
                />
              </th>
            )}
            {cols.map((c) => (
              <th
                key={c.key}
                className="pb-2 pr-4 text-xs font-bold uppercase tracking-wide cursor-pointer select-none"
                style={{ color: C.muted, fontFamily: 'Poppins, sans-serif', width: c.width }}
                onClick={() => handleSort(c.key)}
              >
                {c.label} {sortKey === c.key ? (sortDir === 'asc' ? '↑' : '↓') : ''}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr
              key={i}
              style={{ backgroundColor: i % 2 === 1 ? C.bg : 'transparent', cursor: onRowClick ? 'pointer' : 'default' }}
              onClick={() => onRowClick?.(row)}
              className="hover:bg-indigo-50 transition-colors"
            >
              {selectable && (
                <td className="py-2.5 pr-3" onClick={(e) => e.stopPropagation()}>
                  <input type="checkbox" checked={selected.has(i)} onChange={() => toggle(i)} />
                </td>
              )}
              {cols.map((c) => (
                <td key={c.key} className="py-2.5 pr-4 text-xs" style={{ color: C.text }}>
                  {c.render ? c.render(row[c.key], row) : String(row[c.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <div className="text-center py-10" style={{ color: C.muted }}>
          <p className="text-2xl">📭</p>
          <p className="text-sm mt-2">No records found</p>
        </div>
      )}
    </div>
  )
}

// ─── Pagination ───────────────────────────────────────────────────────────────
export function Pagination({ total, page, perPage, onPage }: { total: number; page: number; perPage: number; onPage: (p: number) => void }) {
  const pages = Math.ceil(total / perPage)
  return (
    <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: `1px solid ${C.border}` }}>
      <span className="text-xs" style={{ color: C.muted }}>
        Showing {Math.min((page - 1) * perPage + 1, total)}–{Math.min(page * perPage, total)} of {total}
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          className="px-2.5 py-1 text-xs rounded border disabled:opacity-40"
          style={{ borderColor: C.border, color: C.text }}
        >
          ‹
        </button>
        {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => onPage(p)}
            className="px-2.5 py-1 text-xs rounded border"
            style={{
              borderColor: page === p ? C.indigo : C.border,
              backgroundColor: page === p ? C.indigo : C.white,
              color: page === p ? C.white : C.text,
            }}
          >
            {p}
          </button>
        ))}
        <button
          onClick={() => onPage(page + 1)}
          disabled={page === pages}
          className="px-2.5 py-1 text-xs rounded border disabled:opacity-40"
          style={{ borderColor: C.border, color: C.text }}
        >
          ›
        </button>
      </div>
    </div>
  )
}

// ─── Upload zone ──────────────────────────────────────────────────────────────
export function UploadZone({ label, accept, multiple }: { label?: string; accept?: string; multiple?: boolean }) {
  const [over, setOver] = useState(false)
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={() => setOver(false)}
      className="border-2 border-dashed rounded-xl flex flex-col items-center justify-center py-14 px-6 text-center transition-colors"
      style={{ borderColor: over ? C.orange : C.border, backgroundColor: over ? '#FFF7ED' : C.bg }}
    >
      <span className="text-4xl mb-3">📤</span>
      <p className="text-sm font-semibold" style={{ color: C.indigo, fontFamily: 'Poppins, sans-serif' }}>
        {label ?? 'Drag & drop files here'}
      </p>
      <p className="text-xs mt-1 mb-4" style={{ color: C.muted }}>or click to browse  {accept ?? '.csv, .xlsx'}</p>
      <label className="cursor-pointer">
        <span
          className="text-xs font-semibold px-4 py-2 rounded text-white"
          style={{ backgroundColor: C.indigo, fontFamily: 'Poppins, sans-serif' }}
        >
          Browse Files
        </span>
        <input type="file" className="hidden" accept={accept} multiple={multiple} />
      </label>
    </div>
  )
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
export function Section({ children }: { children: React.ReactNode }) {
  return <div className="p-6">{children}</div>
}
