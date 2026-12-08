import { useState } from 'react'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Alert from '@mui/material/Alert'
import { Eye, UserCheck, Trash2, FileText, Search, X, Calendar, Clock, User } from 'lucide-react'

import {
  Card, StatusBadge, PageHeader, PrimaryBtn, AccentBtn, GhostBtn,
  DataTable, Pagination, UploadZone, Stepper,
  FormField, FormSection, Section, C, ColDef,
} from '../components/shared'

// ─── Shared volunteer data ───────────────────────────────────────────────────
const VOLUNTEERS: Record<string, unknown>[] = [
  { id: 'VLN-001', name: 'Arjun Kumar', email: 'arjun.k@mail.com', phone: '+91 98765 43210', zone: 'North Zone', dob: '15 Jan 2000', gender: 'Male', idType: 'Aadhaar', idNumber: '1234 5678 9012', city: 'Mumbai', state: 'Maharashtra', address: '123 Marine Drive', status: 'Active', date: '10 Jun 2026', initials: 'AK' },
  { id: 'VLN-002', name: 'Sneha Mehta', email: 'sneha.m@mail.com', phone: '+91 87654 32109', zone: 'West Zone', dob: '22 Mar 2001', gender: 'Female', idType: 'Passport', idNumber: 'P1234567', city: 'Pune', state: 'Maharashtra', address: '45 FC Road', status: 'Pending', date: '12 Jun 2026', initials: 'SM' },
  { id: 'VLN-003', name: 'Rahul Verma', email: 'rahul.v@mail.com', phone: '+91 76543 21098', zone: 'East Zone', dob: '8 Jul 1999', gender: 'Male', idType: 'Aadhaar', idNumber: '9876 5432 1098', city: 'Kolkata', state: 'West Bengal', address: '12 Park Street', status: 'Verified', date: '14 Jun 2026', initials: 'RV' },
  { id: 'VLN-004', name: 'Priya Desai', email: 'priya.d@mail.com', phone: '+91 65432 10987', zone: 'South Zone', dob: '3 Nov 2000', gender: 'Female', idType: 'Aadhaar', idNumber: '5678 9012 3456', city: 'Chennai', state: 'Tamil Nadu', address: '78 Anna Salai', status: 'Approved', date: '15 Jun 2026', initials: 'PD' },
  { id: 'VLN-005', name: 'Nikhil Kulkarni', email: 'nikhil.k@mail.com', phone: '+91 54321 09876', zone: 'North Zone', dob: '19 Feb 2002', gender: 'Male', idType: 'Aadhaar', idNumber: '3456 7890 1234', city: 'Delhi', state: 'Delhi', address: '56 Connaught Place', status: 'Pending', date: '18 Jun 2026', initials: 'NK' },
  { id: 'VLN-006', name: 'Ananya Singh', email: 'ananya.s@mail.com', phone: '+91 43210 98765', zone: 'Central Zone', dob: '25 Aug 2001', gender: 'Female', idType: 'Passport', idNumber: 'P9876543', city: 'Bhopal', state: 'Madhya Pradesh', address: '23 MP Nagar', status: 'Active', date: '20 Jun 2026', initials: 'AS' },
  { id: 'VLN-007', name: 'Deepak Nair', email: 'deepak.n@mail.com', phone: '+91 32109 87654', zone: 'South Zone', dob: '12 May 1998', gender: 'Male', idType: 'Aadhaar', idNumber: '7890 1234 5678', city: 'Kochi', state: 'Kerala', address: '34 MG Road', status: 'Rejected', date: '22 Jun 2026', initials: 'DN' },
  { id: 'VLN-008', name: 'Kavita Iyer', email: 'kavita.i@mail.com', phone: '+91 21098 76543', zone: 'South Zone', dob: '7 Dec 2000', gender: 'Female', idType: 'Aadhaar', idNumber: '2345 6789 0123', city: 'Bangalore', state: 'Karnataka', address: '89 Brigade Road', status: 'Under Review', date: '25 Jun 2026', initials: 'KI' },
]

const ZONES = ['All Zones', 'North Zone', 'South Zone', 'East Zone', 'West Zone', 'Central Zone']

// ─── Event Requirement Data ────────────────────────────────────────────────
const EVENT_REQUIREMENTS = [
  { id: 'REQ-001', event: 'World Athletics Championship 2026', role: 'Marshal', gap: 22, required: 120, assigned: 98, zone: 'North Stadium Gate A' },
  { id: 'REQ-003', event: 'World Athletics Championship 2026', role: 'Logistics Staff', gap: 25, required: 80, assigned: 55, zone: 'Main Storage & Equipment' },
  { id: 'REQ-005', event: 'National Swimming Open', role: 'Registration Desk', gap: 15, required: 50, assigned: 35, zone: 'Aquatic Center Lobby' },
  { id: 'REQ-006', event: 'Cycling Tour 2026', role: 'Transport Coordinator', gap: 20, required: 20, assigned: 0, zone: 'Finish Line Station' },
]

// ─── Direct Event Requirement Assignment Modal ──────────────────────────────
function AssignRequirementModal({ volunteer, onClose, onAssignSuccess }: { volunteer: Record<string, unknown>; onClose: () => void; onAssignSuccess: (msg: string) => void }) {
  const [selectedReq, setSelectedReq] = useState(EVENT_REQUIREMENTS[0].id)
  const [shift, setShift] = useState('Morning (6 AM - 2 PM)')
  const [stationNote, setStationNote] = useState('')
  const [assigned, setAssigned] = useState(false)

  const reqObj = EVENT_REQUIREMENTS.find((r) => r.id === selectedReq) || EVENT_REQUIREMENTS[0]

  const handleConfirm = () => {
    setAssigned(true)
    setTimeout(() => {
      onAssignSuccess(`Assigned ${volunteer.name as string} to ${reqObj.event} — ${reqObj.role} (${reqObj.id})`)
      onClose()
    }, 600)
  }

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ m: 0, p: 2, pb: 1, backgroundColor: C.indigo, color: '#fff', fontSize: '16px', fontWeight: 600 }}>
        Assign Volunteer to Event Requirement
      </DialogTitle>
      <DialogContent sx={{ p: 3, pt: '24px !important' }}>
        {assigned ? (
          <Alert severity="success" sx={{ my: 2 }}>
            Successfully assigned <strong>{volunteer.name as string}</strong> to <strong>{reqObj.event}</strong> ({reqObj.role})!
          </Alert>
        ) : (
          <div className="space-y-4">
            {/* Volunteer Header Info Box */}
            <div className="p-3 rounded-lg bg-indigo-50/60 border border-indigo-100 flex items-center justify-between text-xs">
              <div>
                <span className="text-gray-500 font-medium">Volunteer: </span>
                <span className="font-bold text-indigo-950">{volunteer.name as string}</span>
                <span className="text-gray-400 font-mono ml-1.5">({volunteer.id as string})</span>
              </div>
              <Chip label={volunteer.zone as string} size="small" variant="outlined" sx={{ fontSize: '11px', height: '22px' }} />
            </div>

            {/* Select Requirement Plan */}
            <TextField
              select
              fullWidth
              size="small"
              label="Select Event Requirement & Slot Gap"
              value={selectedReq}
              onChange={(e) => setSelectedReq(e.target.value)}
              helperText="List of active event requirements needing slot fill"
            >
              {EVENT_REQUIREMENTS.map((r) => (
                <MenuItem key={r.id} value={r.id}>
                  <div className="flex items-center justify-between w-full text-xs">
                    <div>
                      <strong>{r.event}</strong> — <span className="text-indigo-900">{r.role}</span> ({r.id})
                    </div>
                    <span className="text-emerald-700 font-semibold ml-2">Gap: {r.gap} open slots</span>
                  </div>
                </MenuItem>
              ))}
            </TextField>

            {/* Shift timing */}
            <TextField
              select
              fullWidth
              size="small"
              label="Select Shift Timing"
              value={shift}
              onChange={(e) => setShift(e.target.value)}
            >
              <MenuItem value="Morning (6 AM - 2 PM)">Morning Shift (6:00 AM – 2:00 PM)</MenuItem>
              <MenuItem value="Afternoon (2 PM - 10 PM)">Afternoon Shift (2:00 PM – 10:00 PM)</MenuItem>
              <MenuItem value="Night (10 PM - 6 AM)">Night Shift (10:00 PM – 6:00 AM)</MenuItem>
            </TextField>

            {/* Station / Zone detail */}
            <TextField
              fullWidth
              size="small"
              label="Assigned Station / Gate"
              defaultValue={reqObj.zone}
              value={stationNote}
              onChange={(e) => setStationNote(e.target.value)}
              placeholder="e.g. North Gate A, Check-in Desk 3"
            />
          </div>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} size="small" variant="text" sx={{ textTransform: 'none', fontSize: '12px', color: '#666' }}>
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          disabled={assigned}
          size="small"
          variant="contained"
          disableElevation
          sx={{ textTransform: 'none', fontSize: '12px', fontWeight: 600, backgroundColor: C.indigo, px: 2 }}
        >
          Confirm Assignment
        </Button>
      </DialogActions>
    </Dialog>
  )
}

// ─── Volunteer Detail Panel (360° Profile Drawer) ──────────────────────────────
function VolunteerDetailPanel({ volunteer: initialVol, onClose }: { volunteer: Record<string, unknown>; onClose: () => void }) {
  const [editing, setEditing] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'assignments' | 'activity'>('overview')
  const [status, setStatus] = useState((initialVol.status as string) || 'Pending')
  const [assignEventOpen, setAssignEventOpen] = useState(false)
  const [assignEvent, setAssignEvent] = useState('Asian Athletics Grand Prix 2026')
  const [assignRole, setAssignRole] = useState('Marshal')
  const [assignShift, setAssignShift] = useState('Morning · 06:00–14:00')
  const [assignStation, setAssignStation] = useState('Main Arena')
  const [selectedDocPreview, setSelectedDocPreview] = useState<string | null>(null)
  const [assignedEvents, setAssignedEvents] = useState([
    { id: 'EVT-101', name: 'World Athletics Championships 2026', role: 'Marshal', zone: 'North Stadium', dates: '15 Jul - 20 Jul 2026', status: 'Confirmed', attendance: '96%' },
    { id: 'EVT-088', name: 'National Swimming Open', role: 'Registration Staff', zone: 'Aquatic Center', dates: '02 Jun - 05 Jun 2026', status: 'Completed', attendance: '100%' },
  ])

  const docsList = [
    { id: 'doc-1', name: 'ID Proof (Aadhaar/Passport)', type: 'PDF / JPEG (1.4 MB)', date: '11 Jun 2026', status: 'Verified' },
    { id: 'doc-2', name: 'Address Proof', type: 'PDF (850 KB)', date: '11 Jun 2026', status: 'Pending' },
    { id: 'doc-3', name: 'Accreditation Photo', type: 'PNG (2.1 MB)', date: '10 Jun 2026', status: 'Verified' },
    { id: 'doc-4', name: 'Police Clearance Cert', type: 'PDF (1.1 MB)', date: '09 Jun 2026', status: 'Pending' },
  ]

  const handleAssignEvent = (eventName: string, role: string, shift: string, station: string) => {
    if (!eventName) return
    setAssignedEvents((prev) => [
      { id: `EVT-${Math.floor(100 + Math.random() * 900)}`, name: eventName, role: `${role || 'General Support'} · ${shift}`, zone: station || 'Main Arena', dates: 'Aug 2026', status: 'Confirmed', attendance: '100%' },
      ...prev,
    ])
    setAssignEventOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end transition-opacity duration-200">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" onClick={onClose} />

      {/* Drawer Container */}
      <div
        className="relative z-10 flex flex-col bg-white h-full overflow-hidden shadow-2xl transition-all duration-300"
        style={{ width: 640 }}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b flex flex-col gap-3" style={{ backgroundColor: C.indigo, borderColor: C.border }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-base shadow-inner"
                style={{ backgroundColor: C.orange, color: '#FFFFFF', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {(initialVol.initials as string) || (initialVol.name as string).substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-white text-lg font-semibold tracking-tight" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    {initialVol.name as string}
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded font-mono font-medium text-white/80 bg-white/10">
                    {initialVol.id as string}
                  </span>
                </div>
                <p className="text-xs text-white/70 mt-0.5 flex items-center gap-2">
                  <span>Registered: {initialVol.date as string}</span>
                  <span>•</span>
                  <span>{initialVol.zone as string}</span>
                </p>
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center gap-2">
              <IconButton onClick={onClose} size="small" sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: '#fff', backgroundColor: 'rgba(255,255,255,0.1)' } }}>
                ✕
              </IconButton>
            </div>
          </div>

          {/* Quick Status Bar */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <span className="text-white/60">Status:</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="bg-white/15 text-white text-xs font-medium rounded px-2.5 py-1 outline-none cursor-pointer border border-white/20 hover:bg-white/20 transition-all"
              >
                <option value="Active" className="text-gray-900">Active</option>
                <option value="Verified" className="text-gray-900">Verified</option>
                <option value="Approved" className="text-gray-900">Approved</option>
                <option value="Pending" className="text-gray-900">Pending</option>
                <option value="Under Review" className="text-gray-900">Under Review</option>
                <option value="Rejected" className="text-gray-900">Rejected</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={status} />
              <span className="text-white/60">•</span>
              <span className="text-emerald-300 text-xs font-semibold">Verified Profile</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b bg-gray-50/80 px-6 gap-6" style={{ borderColor: C.border }}>
          {[
            { id: 'overview', label: '👤 Profile Overview' },
            { id: 'documents', label: '📄 Documents' },
            { id: 'assignments', label: '🎟️ Event Shifts' },
            { id: 'activity', label: '📜 Audit Log' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`py-3 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'border-indigo-900 text-indigo-950 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
              style={{
                borderColor: activeTab === tab.id ? C.indigo : 'transparent',
                color: activeTab === tab.id ? C.indigo : undefined,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Quick KPI stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-lg border bg-gray-50/50" style={{ borderColor: C.border }}>
                  <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Assigned Events</p>
                  <p className="text-lg font-bold text-indigo-950 mt-0.5">{assignedEvents.length}</p>
                </div>
                <div className="p-3 rounded-lg border bg-gray-50/50" style={{ borderColor: C.border }}>
                  <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Attendance Rate</p>
                  <p className="text-lg font-bold text-emerald-600 mt-0.5">98.5%</p>
                </div>
                <div className="p-3 rounded-lg border bg-gray-50/50" style={{ borderColor: C.border }}>
                  <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Uniform Size</p>
                  <p className="text-lg font-bold text-orange-600 mt-0.5">Medium (M)</p>
                </div>
              </div>

              {/* Personal Information */}
              <div className="border rounded-xl p-4 bg-white shadow-xs" style={{ borderColor: C.border }}>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide flex items-center gap-1.5">
                    <span>📇</span> Personal Details
                  </h4>
                  <Button
                    size="small"
                    variant="text"
                    onClick={() => setEditing(!editing)}
                    sx={{ textTransform: 'none', fontSize: '11px', fontWeight: 600 }}
                  >
                    {editing ? 'Done' : 'Edit'}
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                  {[
                    ['Full Name', initialVol.name],
                    ['Date of Birth', initialVol.dob],
                    ['Gender', initialVol.gender],
                    ['ID Type', initialVol.idType],
                    ['ID Number', initialVol.idNumber],
                    ['Zone', initialVol.zone],
                  ].map(([label, val]) => (
                    <div key={label as string} className="py-1 border-b border-gray-100 flex flex-col justify-center">
                      <span className="text-gray-400 text-[11px]">{label as string}</span>
                      {editing ? (
                        <input
                          defaultValue={val as string}
                          className="mt-0.5 border rounded px-2 py-1 text-xs outline-none focus:border-indigo-600"
                        />
                      ) : (
                        <span className="font-semibold text-gray-800 mt-0.5">{val as string}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="border rounded-xl p-4 bg-white shadow-xs" style={{ borderColor: C.border }}>
                <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                  <span>📞</span> Contact & Address Details
                </h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                  {[
                    ['Email Address', initialVol.email],
                    ['Phone Number', initialVol.phone],
                    ['City', initialVol.city],
                    ['State', initialVol.state],
                    ['Address', initialVol.address],
                  ].map(([label, val]) => (
                    <div key={label as string} className="py-1 border-b border-gray-100 flex flex-col justify-center">
                      <span className="text-gray-400 text-[11px]">{label as string}</span>
                      <span className="font-semibold text-gray-800 mt-0.5">{val as string}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DOCUMENTS (VIEW ONLY) */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide">Volunteer Documents</h4>
                <p className="text-xs text-gray-500">View uploaded identity and verification documents.</p>
              </div>

              <div className="space-y-3">
                {docsList.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 rounded-xl border flex items-center justify-between bg-white hover:border-gray-300 transition-all"
                    style={{ borderColor: C.border }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-lg">
                        📄
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-900">{doc.name}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">Uploaded on {doc.date} • {doc.type}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Chip
                        label={doc.status}
                        size="small"
                        color={doc.status === 'Verified' ? 'success' : 'warning'}
                        variant="outlined"
                        sx={{ fontSize: '11px', height: '24px', fontWeight: 600 }}
                      />

                      {/* ONLY VIEW BUTTON FOR DOCUMENTS */}
                      <Button
                        size="small"
                        variant="contained"
                        disableElevation
                        onClick={() => setSelectedDocPreview(doc.name)}
                        sx={{
                          fontSize: '11px',
                          textTransform: 'none',
                          fontWeight: 600,
                          backgroundColor: C.indigo,
                          color: '#fff',
                          minWidth: '60px',
                          height: '28px',
                          '&:hover': { backgroundColor: '#141038' }
                        }}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Document Preview Box */}
              {selectedDocPreview ? (
                <div className="p-4 border border-indigo-200 rounded-xl bg-indigo-50/50 flex flex-col items-center justify-center text-center py-6">
                  <span className="text-3xl mb-2">📄</span>
                  <p className="text-xs font-bold text-indigo-950">Viewing Document: {selectedDocPreview}</p>
                  <p className="text-[11px] text-gray-600 mt-1 max-w-md">
                    Document verified for {initialVol.name as string} ({initialVol.id as string}). File format: PDF/JPEG.
                  </p>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => setSelectedDocPreview(null)}
                    sx={{ mt: 2, fontSize: '11px', textTransform: 'none' }}
                  >
                    Close Preview
                  </Button>
                </div>
              ) : (
                <div className="p-4 border border-dashed rounded-xl bg-gray-50 flex flex-col items-center justify-center text-center py-6">
                  <span className="text-3xl mb-2">🪪</span>
                  <p className="text-xs font-semibold text-gray-800">Select a document above and click "View" to preview.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ASSIGNMENTS */}
          {activeTab === 'assignments' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide">Event Assignments</h4>
                  <p className="text-xs text-gray-500">Active event assignments and shift history.</p>
                </div>
                <Button
                  size="small"
                  variant="contained"
                  disableElevation
                  onClick={() => setAssignEventOpen(!assignEventOpen)}
                  sx={{ fontSize: '11px', textTransform: 'none', backgroundColor: C.indigo }}
                >
                  Assign Event
                </Button>
              </div>

              {assignEventOpen && (
                <div className="mt-5 p-5 border rounded-xl bg-indigo-50/70" style={{ borderColor: C.indigo }}>
                  <div className="pb-4 mb-4 border-b" style={{ borderColor: '#C7D2FE' }}>
                    <p className="text-sm font-bold text-indigo-950">Assign Volunteer to Event</p>
                    <p className="text-xs mt-1 text-gray-500">Select the operational details for this volunteer’s event shift.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                    <TextField select fullWidth size="small" label="Event" value={assignEvent} onChange={(e) => setAssignEvent(e.target.value)}>
                      <MenuItem value="Asian Athletics Grand Prix 2026">Asian Athletics Grand Prix 2026</MenuItem><MenuItem value="State Badminton Championship">State Badminton Championship</MenuItem><MenuItem value="City Marathon 2026">City Marathon 2026</MenuItem>
                    </TextField>
                    <TextField select fullWidth size="small" label="Role" value={assignRole} onChange={(e) => setAssignRole(e.target.value)}>
                      <MenuItem value="Marshal">Marshal</MenuItem><MenuItem value="Medical Staff">Medical Staff</MenuItem><MenuItem value="Logistics">Logistics</MenuItem>
                    </TextField>
                    <TextField select fullWidth size="small" label="Shift" value={assignShift} onChange={(e) => setAssignShift(e.target.value)}>
                      <MenuItem value="Morning · 06:00–14:00">Morning · 06:00–14:00</MenuItem><MenuItem value="Afternoon · 14:00–22:00">Afternoon · 14:00–22:00</MenuItem><MenuItem value="Night · 22:00–06:00">Night · 22:00–06:00</MenuItem>
                    </TextField>
                    <TextField fullWidth size="small" label="Station / Gate" value={assignStation} onChange={(e) => setAssignStation(e.target.value)} />
                  </div>
                  <div className="flex justify-end gap-2 mt-6 pt-4 border-t" style={{ borderColor: '#C7D2FE' }}>
                    <Button size="small" variant="text" onClick={() => setAssignEventOpen(false)} sx={{ textTransform: 'none', fontSize: '11px' }}>
                      Cancel
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      disableElevation
                      onClick={() => handleAssignEvent(assignEvent, assignRole, assignShift, assignStation)}
                      sx={{ textTransform: 'none', fontSize: '11px', backgroundColor: C.indigo }}
                    >
                      Confirm
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {assignedEvents.map((evt) => (
                  <div key={evt.id} className="p-4 rounded-xl border bg-white flex items-center justify-between shadow-xs" style={{ borderColor: C.border }}>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-gray-600">{evt.id}</span>
                        <h5 className="text-xs font-bold text-indigo-950">{evt.name}</h5>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">Role: {evt.role} • Zone: {evt.zone}</p>
                    </div>
                    <Chip label={evt.status} size="small" color="success" sx={{ fontSize: '11px', fontWeight: 600 }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ACTIVITY LOG */}
          {activeTab === 'activity' && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide">Activity Timeline</h4>
              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
                {[
                  { title: 'Status updated to Active', subtitle: 'Super Admin changed status from Pending to Active', time: 'Today at 10:15 AM' },
                  { title: 'Assigned to World Athletics 2026', subtitle: 'Role: Marshal', time: 'Yesterday at 04:30 PM' },
                  { title: 'Identity Document Uploaded', subtitle: 'Aadhaar Card copy submitted', time: '11 Jun 2026' },
                ].map((item, idx) => (
                  <div key={idx} className="relative flex items-start gap-3">
                    <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-indigo-600" />
                    <div>
                      <p className="text-xs font-bold text-gray-900">{item.title}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{item.subtitle}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-4 border-t flex items-center justify-between bg-gray-50" style={{ borderColor: C.border }}>
          <div className="text-xs text-gray-500">
            ID: <span className="font-semibold text-gray-700">{initialVol.id as string}</span>
          </div>
          <Button
            size="small"
            variant="outlined"
            onClick={onClose}
            sx={{ textTransform: 'none', fontSize: '11px', color: C.indigo, borderColor: C.indigo }}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}

// ─── All Volunteers Screen ───────────────────────────────────────────────────
export function AllVolunteers() {
  const [page, setPage] = useState(1)
  const [zone, setZone] = useState('All Zones')
  const [search, setSearch] = useState('')
  const [detail, setDetail] = useState<Record<string, unknown> | null>(null)
  const [assignTarget, setAssignTarget] = useState<Record<string, unknown> | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const filtered = VOLUNTEERS.filter((v) => {
    const matchZone = zone === 'All Zones' || v.zone === zone
    const q = search.toLowerCase()
    const matchSearch = !q || (v.name as string).toLowerCase().includes(q) || (v.email as string).toLowerCase().includes(q) || (v.id as string).toLowerCase().includes(q)
    return matchZone && matchSearch
  })

  // Table Columns with Material UI Actions (View, Assign, Delete only, minimal text)
  const cols: ColDef[] = [
    {
      key: 'name', label: 'Name',
      render: (_, row) => (
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
            style={{ backgroundColor: C.indigo, color: C.white }}
          >
            {(row.initials as string) || (row.name as string).substring(0, 2)}
          </div>
          <div>
            <p className="text-xs font-semibold hover:underline cursor-pointer" style={{ color: C.indigo }} onClick={() => setDetail(row)}>
              {row.name as string}
            </p>
            <p className="text-xs mt-0.5" style={{ color: C.muted }}>{row.email as string}</p>
          </div>
        </div>
      ),
    },
    { key: 'id', label: 'ID', width: '90px' },
    { key: 'phone', label: 'Phone' },
    { key: 'zone', label: 'Zone' },
    {
      key: 'status', label: 'Status',
      render: (v) => <StatusBadge status={v as string} />,
    },
    {
      key: 'actions', label: 'Actions',
      render: (_, row) => (
        <div className="flex items-center gap-1.5">
          {/* VIEW ACTION */}
          <Button
            size="small"
            variant="contained"
            disableElevation
            onClick={() => setDetail(row)}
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

          {/* DIRECT EVENT REQUIREMENT ASSIGN ACTION */}
          <Button
            size="small"
            variant="outlined"
            onClick={() => setAssignTarget(row)}
            sx={{
              fontSize: '11px',
              textTransform: 'none',
              fontWeight: 600,
              borderColor: '#F97316',
              color: '#C2410C',
              px: 1.5,
              py: 0.4,
              minWidth: '58px',
              height: '26px',
              '&:hover': { borderColor: '#EA580C', backgroundColor: '#FFF7ED' }
            }}
          >
            Assign
          </Button>

          {/* DELETE ACTION */}
          <Button
            size="small"
            variant="text"
            color="error"
            onClick={() => {}}
            sx={{
              fontSize: '11px',
              textTransform: 'none',
              fontWeight: 600,
              px: 1,
              py: 0.4,
              minWidth: '52px',
              height: '26px',
              '&:hover': { backgroundColor: '#FEE2E2' }
            }}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ]

  return (
    <Section>
      <PageHeader
        title="All Volunteers"
        subtitle={`${filtered.length} volunteers active in database`}
        actions={<AccentBtn small>+ Add Volunteer</AccentBtn>}
      />

      {toastMessage && (
        <Alert severity="success" onClose={() => setToastMessage(null)} sx={{ mb: 3 }}>
          {toastMessage}
        </Alert>
      )}

      {/* Filter bar: zones + search only */}
      <div className="flex items-center gap-3 mb-5">
        <select
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          className="text-xs rounded px-3 py-2 border outline-none"
          style={{ borderColor: C.border, color: C.text, backgroundColor: C.white }}
        >
          {ZONES.map((z) => <option key={z}>{z}</option>)}
        </select>
        <div
          className="flex-1 flex items-center gap-2 rounded px-3 py-2"
          style={{ border: `1px solid ${C.border}`, backgroundColor: C.white }}
        >
          <span style={{ color: C.muted }}>🔍</span>
          <input
            type="text"
            placeholder="Search by name, email, or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none w-full text-xs"
            style={{ color: C.textPrimary }}
          />
        </div>
      </div>

      <Card className="p-5">
        <DataTable cols={cols} rows={filtered} selectable />
        <Pagination total={filtered.length} page={page} perPage={6} onPage={setPage} />
      </Card>

      {/* Profile Detail Drawer */}
      {detail && <VolunteerDetailPanel volunteer={detail} onClose={() => setDetail(null)} />}

      {/* Direct Event Requirement Assignment Modal */}
      {assignTarget && (
        <AssignRequirementModal
          volunteer={assignTarget}
          onClose={() => setAssignTarget(null)}
          onAssignSuccess={(msg) => setToastMessage(msg)}
        />
      )}
    </Section>
  )
}

// ─── Add Volunteer (4 steps — no Event & Role) ─────────────────────────────────
const ADD_STEPS = ['Personal Info', 'Contact Details', 'Documents', 'Review']

export function AddVolunteer() {
  const [step, setStep] = useState(0)

  const stepContent = [
    // Step 0: Personal Info
    <FormSection title="Personal Information" key="0">
      <FormField label="First Name" placeholder="Enter first name" required />
      <FormField label="Last Name" placeholder="Enter last name" required />
      <FormField label="Date of Birth" type="date" required />
      <FormField label="Gender" type="select" />
      <FormField label="Nationality" type="select" />
      <FormField label="ID Type" type="select" />
      <FormField label="ID Number" placeholder="Enter ID number" required />
      <FormField label="Zone" type="select" />
    </FormSection>,

    // Step 1: Contact
    <FormSection title="Contact Details" key="1">
      <FormField label="Email Address" type="email" placeholder="email@example.com" required />
      <FormField label="Phone Number" type="tel" placeholder="+91 00000 00000" required />
      <FormField label="Alternate Phone" type="tel" placeholder="+91 00000 00000" />
      <FormField label="City" placeholder="City" />
      <FormField label="State" type="select" />
      <FormField label="PIN Code" placeholder="000000" />
      <div className="col-span-2">
        <FormField label="Address" type="textarea" placeholder="Full address" />
      </div>
    </FormSection>,

    // Step 2: Documents
    <div key="2">
      <h3 className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Document Upload</h3>
      <div className="grid grid-cols-2 gap-5">
        {['Photo ID (Front)', 'Photo ID (Back)', 'Address Proof', 'Profile Photo'].map((d) => (
          <div key={d}>
            <p className="text-xs font-semibold mb-2" style={{ color: C.indigo }}>{d}</p>
            <UploadZone label={`Upload ${d}`} accept=".jpg,.png,.pdf" />
          </div>
        ))}
      </div>
    </div>,

    // Step 3: Review
    <div key="3">
      <h3 className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Review & Submit</h3>
      <div className="grid grid-cols-2 gap-5">
        {[
          { section: 'Personal Info', fields: [['Full Name', 'Arjun Kumar'], ['DOB', '15 Jan 2000'], ['Gender', 'Male'], ['ID Type', 'Aadhaar'], ['ID Number', '1234 5678 9012'], ['Zone', 'North Zone']] },
          { section: 'Contact Details', fields: [['Email', 'arjun.k@mail.com'], ['Phone', '+91 98765 43210'], ['City', 'Mumbai'], ['State', 'Maharashtra'], ['PIN', '400001']] },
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
      <PageHeader title="Add Volunteer" subtitle="Register a new volunteer" />
      <Card className="p-6">
        <Stepper steps={ADD_STEPS} current={step} />
        <div className="min-h-64">{stepContent[step]}</div>
        <div className="flex justify-between mt-8 pt-5" style={{ borderTop: `1px solid ${C.border}` }}>
          <div className="flex gap-2">
            <GhostBtn onClick={() => setStep(Math.max(0, step - 1))}>← Back</GhostBtn>
            <GhostBtn small>Save Draft</GhostBtn>
          </div>
          {step < ADD_STEPS.length - 1
            ? <PrimaryBtn onClick={() => setStep(step + 1)}>Next →</PrimaryBtn>
            : <AccentBtn>Submit</AccentBtn>
          }
        </div>
      </Card>
    </Section>
  )
}

// ─── Bulk Import (unchanged) ───────────────────────────────────────────────────
export function BulkImport() {
  const [uploaded, setUploaded] = useState(false)
  const validationRows: Record<string, unknown>[] = uploaded ? [
    { row: 1, name: 'Arjun Kumar', email: 'arjun.k@mail.com', status: 'Valid', error: '—' },
    { row: 2, name: 'Sneha Mehta', email: 'sneha.m@mail.com', status: 'Valid', error: '—' },
    { row: 3, name: 'Bad Entry', email: 'not-an-email', status: 'Rejected', error: 'Invalid email format' },
    { row: 4, name: 'Rahul Verma', email: 'rahul.v@mail.com', status: 'Valid', error: '—' },
    { row: 5, name: '', email: 'no-name@mail.com', status: 'Rejected', error: 'Name is required' },
  ] : []
  const validCount = validationRows.filter((r) => r.status === 'Valid').length
  const rejectedCount = validationRows.filter((r) => r.status === 'Rejected').length
  return (
    <Section>
      <PageHeader title="Bulk Import Volunteers" subtitle="Upload a CSV or Excel file to import multiple volunteers" />
      <Card className="p-6 mb-5">
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm font-semibold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Upload File</p>
          <a href="#" className="text-xs font-semibold" style={{ color: C.orange }}>↓ Download Template</a>
        </div>
        <UploadZone label="Drag & drop CSV / Excel file" accept=".csv,.xlsx" />
        {!uploaded && <div className="mt-4 flex justify-end"><PrimaryBtn onClick={() => setUploaded(true)}>Validate File</PrimaryBtn></div>}
      </Card>
      {uploaded && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-5">
            {[['Total Rows', validationRows.length, undefined], ['Valid', validCount, '#10B981'], ['Rejected', rejectedCount, '#EF4444'], ['Duplicate', 0, C.orange]].map(([l, v, c]) => (
              <Card key={l as string} className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.muted, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{l as string}</p>
                <p className="text-3xl font-bold mt-1" style={{ color: (c as string) ?? C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{v as number}</p>
              </Card>
            ))}
          </div>
          <Card className="p-5 mb-5">
            <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Validation Results</p>
            <DataTable
              cols={[
                { key: 'row', label: 'Row #', width: '60px' },
                { key: 'name', label: 'Name' },
                { key: 'email', label: 'Email' },
                { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
                { key: 'error', label: 'Error / Note' },
              ]}
              rows={validationRows}
            />
          </Card>
          <div className="flex justify-end gap-3">
            <GhostBtn>Fix Errors</GhostBtn>
            <AccentBtn>Import {validCount} Valid Records</AccentBtn>
          </div>
        </>
      )}
    </Section>
  )
}

// ─── Bulk Import Documents (unchanged) ────────────────────────────────────────
export function BulkImportDocuments() {
  const uploads = [
    { name: 'id_arjun_kumar.pdf', size: '1.2 MB', progress: 100, status: 'Completed' },
    { name: 'id_sneha_mehta.pdf', size: '0.9 MB', progress: 100, status: 'Completed' },
    { name: 'id_rahul_verma.jpg', size: '2.1 MB', progress: 60, status: 'In Progress' },
    { name: 'id_priya_desai.png', size: '1.8 MB', progress: 0, status: 'Pending' },
  ]
  return (
    <Section>
      <PageHeader title="Bulk Import Documents" subtitle="Upload identity documents for multiple volunteers" />
      <Card className="p-6 mb-5">
        <UploadZone label="Drag & drop ID documents" accept=".jpg,.png,.pdf" multiple />
        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Document Type <span style={{ color: C.orange }}>*</span></label>
            <select className="w-full text-xs rounded px-3 py-2 outline-none" style={{ border: `1px solid ${C.border}` }}>
              <option>Photo ID (Aadhaar)</option><option>Passport</option><option>Address Proof</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Match by Volunteer ID</label>
            <input type="text" placeholder="e.g. VLN-001, VLN-002…" className="w-full text-xs rounded px-3 py-2 outline-none" style={{ border: `1px solid ${C.border}` }} />
          </div>
        </div>
      </Card>
      <Card className="p-5">
        <p className="text-sm font-bold mb-4" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Upload Progress</p>
        <div className="space-y-3">
          {uploads.map((u) => (
            <div key={u.name} className="flex items-center gap-4 p-3 rounded-lg" style={{ border: `1px solid ${C.border}` }}>
              <span className="text-xl">📄</span>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-semibold" style={{ color: C.textPrimary }}>{u.name}</span>
                  <span className="text-xs" style={{ color: C.muted }}>{u.size}</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ backgroundColor: C.border }}>
                  <div className="h-1.5 rounded-full transition-all" style={{ width: `${u.progress}%`, backgroundColor: u.status === 'Completed' ? '#10B981' : C.orange }} />
                </div>
              </div>
              <StatusBadge status={u.status} />
            </div>
          ))}
        </div>
      </Card>
    </Section>
  )
}

// ─── Advanced Search (unchanged) ──────────────────────────────────────────────
export function VolunteerAdvancedSearch() {
  const [searched, setSearched] = useState(false)
  return (
    <Section>
      <PageHeader title="Advanced Search — Volunteers" subtitle="Multi-criteria volunteer lookup" />
      <Card className="p-5 mb-5">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <FormField label="Volunteer ID" placeholder="VLN-XXX" />
          <FormField label="Full Name" placeholder="Search by name" />
          <FormField label="Email" type="email" placeholder="email@example.com" />
          <FormField label="Phone" type="tel" placeholder="+91 00000 00000" />
          <FormField label="Zone" type="select" />
          <FormField label="Status" type="select" />
          <FormField label="Registration From" type="date" />
          <FormField label="Registration To" type="date" />
          <FormField label="City" placeholder="City" />
        </div>
        <div className="flex justify-end gap-3">
          <GhostBtn>Reset</GhostBtn>
          <PrimaryBtn onClick={() => setSearched(true)}>🔍 Search</PrimaryBtn>
        </div>
      </Card>
      {searched && (
        <Card className="p-5">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm font-semibold" style={{ color: C.indigo }}>{VOLUNTEERS.length} results found</p>
            <GhostBtn small>↓ Export Results</GhostBtn>
          </div>
          <DataTable
            cols={[
              { key: 'id', label: 'ID', width: '90px' },
              {
                key: 'name', label: 'Volunteer',
                render: (_, r) => (
                  <div>
                    <p className="text-xs font-semibold" style={{ color: C.indigo }}>{r.name as string}</p>
                    <p className="text-xs" style={{ color: C.muted }}>{r.email as string}</p>
                  </div>
                ),
              },
              { key: 'zone', label: 'Zone' },
              { key: 'city', label: 'City' },
              { key: 'date', label: 'Reg. Date' },
              { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
            ]}
            rows={VOLUNTEERS}
          />
        </Card>
      )}
    </Section>
  )
}

// ─── Verification Queue — search only, no filter bar ──────────────────────────
export function VerificationQueue() {
  const [selected, setSelected] = useState<Record<string, unknown> | null>(null)
  const [search, setSearch] = useState('')
  const pending = VOLUNTEERS.filter((v) => v.status === 'Pending' || v.status === 'Under Review')
    .filter((v) => {
      const q = search.toLowerCase()
      return !q || (v.name as string).toLowerCase().includes(q) || (v.id as string).toLowerCase().includes(q) || (v.email as string).toLowerCase().includes(q)
    })

  return (
    <Section>
      <PageHeader
        title="Verification Queue"
        subtitle={`${pending.length} volunteers awaiting verification`}
      />

      {/* Search only — no filters, no apply/reset */}
      <div
        className="flex items-center gap-2 rounded px-3 py-2.5 mb-5"
        style={{ border: `1px solid ${C.border}`, backgroundColor: C.white, maxWidth: 360 }}
      >
        <span style={{ color: C.muted }}>🔍</span>
        <input
          type="text"
          placeholder="Search by name, ID, or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent outline-none w-full text-xs"
          style={{ color: C.textPrimary }}
        />
      </div>

      <div className="flex gap-5">
        <Card className="p-5 flex-1">
          <DataTable
            cols={[
              {
                key: 'name', label: 'Volunteer',
                render: (_, r) => (
                  <div>
                    <p className="text-xs font-semibold" style={{ color: C.indigo }}>{r.name as string}</p>
                    <p className="text-xs" style={{ color: C.muted }}>{r.email as string}</p>
                  </div>
                ),
              },
              { key: 'id', label: 'ID', width: '90px' },
              { key: 'zone', label: 'Zone' },
              { key: 'date', label: 'Submitted' },
              { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v as string} /> },
              {
                key: 'action', label: 'Action',
                render: (_, r) => (
                  <button
                    className="text-xs px-2.5 py-1 rounded font-semibold"
                    style={{ backgroundColor: '#EFF6FF', color: C.indigo }}
                    onClick={() => setSelected(r)}
                  >
                    Review
                  </button>
                ),
              },
            ]}
            rows={pending}
            onRowClick={setSelected}
          />
        </Card>

        {selected && (
          <Card className="p-5" style={{ width: 320, flexShrink: 0 }}>
            <div className="flex justify-between items-start mb-4">
              <p className="text-sm font-bold" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Volunteer Detail</p>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-700">✕</button>
            </div>
            <div className="p-3 rounded-lg mb-4" style={{ backgroundColor: C.bg }}>
              <p className="text-sm font-bold" style={{ color: C.indigo }}>{selected.name as string}</p>
              <p className="text-xs mt-0.5" style={{ color: C.muted }}>{selected.email as string}</p>
              <div className="mt-1.5"><StatusBadge status={selected.status as string} /></div>
            </div>
            <div className="space-y-2 mb-4">
              {[['Volunteer ID', selected.id], ['Zone', selected.zone], ['City', selected.city], ['Submitted', selected.date]].map(([k, v]) => (
                <div key={k as string} className="flex justify-between text-xs py-1.5 border-b" style={{ borderColor: C.bg }}>
                  <span style={{ color: C.muted }}>{k as string}</span>
                  <span className="font-semibold" style={{ color: C.textPrimary }}>{v as string}</span>
                </div>
              ))}
            </div>
            <p className="text-xs font-semibold mb-2" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Documents</p>
            <div className="flex gap-2 mb-4">
              {['ID Front', 'ID Back', 'Address'].map((d) => (
                <button key={d} className="flex flex-col items-center gap-1 px-3 py-2 rounded text-xs" style={{ border: `1px solid ${C.border}`, color: C.text }}>
                  <span className="text-lg">📄</span>{d}
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold mb-2" style={{ color: C.indigo, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Remarks</p>
            <textarea rows={3} placeholder="Add verification notes…" className="w-full text-xs rounded px-3 py-2 mb-4 outline-none resize-none" style={{ border: `1px solid ${C.border}` }} />
            <div className="flex gap-2">
              <button className="flex-1 py-2 rounded text-xs font-semibold text-white" style={{ backgroundColor: '#10B981', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>✓ Approve</button>
              <button className="flex-1 py-2 rounded text-xs font-semibold text-white" style={{ backgroundColor: '#EF4444', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>✕ Reject</button>
            </div>
          </Card>
        )}
      </div>
    </Section>
  )
}
