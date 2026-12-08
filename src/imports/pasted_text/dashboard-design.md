You are designing a professional enterprise web application called 
Khelsetu — a Volunteer Management System for large-scale sporting 
events. Desktop-first responsive web interface at 1440px wide.

Design System:
- Primary: Deep Indigo #1E194D
- Accent: Golden Orange #F59B3A
- Light background: #F5F6FA
- Surface/card: #FFFFFF
- Text primary: #000000
- Text on dark: #FFFFFF
- Primary typeface: Poppins Bold
- Secondary typeface: Nunito Regular

Global Layout:
- Fixed left sidebar: 240px, Deep Indigo #1E194D
- Fixed top header bar: 64px, Deep Indigo #1E194D
- Main content area: #F5F6FA
- 8px spacing grid
- Card border radius: 8px
- Button border radius: 4px
- Card shadow: 0 2px 8px rgba(0,0,0,0.08)

Sidebar:
- Logo top
- Navigation with outline icons
- Active item: Golden Orange left border + tint background
- Hover: indigo tint
- Expandable sections with chevron
- Bottom: initials avatar + role label + logout icon
- No human photos

Header:
- Left: module name + breadcrumb
- Right: search bar + notification bell + initials avatar
- No human photos

Components:
- KPI cards: white, shadow, Golden Orange accent on metric
- Tables: white, alternating rows #F5F6FA, 
  sortable headers Poppins, data Nunito
- Status badges: pill, text + color, never color alone
- Primary button: Deep Indigo fill, white text
- Accent button: Golden Orange fill, white text
- Ghost button: Deep Indigo border and text
- Forms: grouped sections, inline validation
- Charts: Deep Indigo and Golden Orange palette only
- Icons: outline, 20px
- Empty states: icon + text + action button

Constraints:
- No human photos or face illustrations anywhere
- Initials-only avatars
- No stock imagery
- No gradients or decorative backgrounds
- Max 2 font families
- Status always color + text or icon

Dashboard
Design a dashboard screen for Kridanex VMS.

Branding:
- App name: Kridanex
- Logo: will be provided separately — leave a placeholder 
  logo area in the top left of the header
- Do not generate a logo or wordmark

Header Bar:
- Left: logo placeholder area
- Right: notification bell icon, Add button, user initials avatar
- Header functionality and layout remains exactly as before

Row 1 — Three KPI Cards:

Card 1:
- Label: Total Active Volunteers
- Large metric number
- Mini line sparkline chart inside card
- Trend indicator below: growth number + last 30 days label
- Capacity percentage bottom right

Card 2:
- Label: Pending Actions
- Large metric number
- Two item breakdown list inside card:
  Item 1: Verification Queue — count
  Item 2: Docs Pending — count
- Total backlog label at bottom

Card 3:
- Label: Event Status Overview
- Large metric number (total events)
- Two stat blocks side by side below:
  Block 1: Ongoing count
  Block 2: Upcoming count
- Two labels below: live percentage + upcoming count

Row 2 — Three Content Cards:

Card 1: 30-Day Registration Trend
- Subtitle: date range label
- Area line chart showing volunteer signup trend
- Y axis with value markers
- X axis with date labels

Card 2: Volunteer Status
- Subtitle: Pipeline breakdown
- Horizontal progress bar list:
  - Registered — 100% — count
  - Under Review — percentage — count
  - Verified — percentage — count
  - Approved — percentage — count
  - Rejected — percentage — count
- Each bar has a distinct color dot indicator

Card 3: Event Status
- Subtitle: Events grouped by lifecycle status
- Donut chart center with total count label inside
- Legend grid below chart:
  - Draft — count
  - Published — count
  - Open for Registration — count
  - Assignment — count
  - Completed — count
  - Pending — count
  - Approved — count
  - Rejected — count
  - Cancelled — count
  - Postponed — count

Row 3 — Two Content Cards:

Card 1: Event Context
- Subtitle: registered events count
- Search input field at top
- Filter icon top right
- List of events below search:
  Each item: event ID, event name, Live status badge
- Shows 4 events in list

Card 2: Recent Activity
- Subtitle: Latest volunteer updates
- View all link top right
- Table with columns:
  Volunteer (initials avatar + name + email),
  Registration Date,
  Status badge,
  Action button
- Shows 6 volunteer rows
- Status badges: Active, Pending, Completed
- Action buttons: Verify (for pending), view icon (for others)

Design System:
- Primary: Deep Indigo #1E194D
- Accent: Golden Orange #F59B3A
- Background: #F5F6FA
- Card surface: #FFFFFF
- Text primary: #000000
- Text on dark: #FFFFFF
- Primary typeface: Poppins Bold
- Secondary typeface: Nunito Regular

Constraints:
- No human photos or face illustrations
- Initials-only circular avatars
- No stock imagery
- No gradients or decorative backgrounds
- Max 2 font families
- Status always color + text label
- Logo area is a placeholder box only

Volunteer Management
Screen 1: All Volunteers
- Filter bar full width
- Data table with checkbox, initials avatar, 
  status badge, action column
- Bulk action toolbar on row selection
- Pagination footer

Screen 2: Add Volunteer
- Progress stepper at top, 5 steps
- Grouped form fields per step
- Back, Next, Save Draft navigation
- Final step: read-only review layout

Screen 3: Bulk Import
- Drag and drop upload zone
- Validation results table below after upload
- Summary count bar
- Action button row

Screen 4: Bulk Import Documents
- Multi-file upload zone
- ID mapping field
- Upload progress list below

Screen 5: Advanced Search
- Multi-field search form top
- Results table below
- Export button above results

Screen 6: Verification Queue
- Filter bar
- Data table with status badges and action buttons
- Side panel on row click: 
  summary, document icons, approve/reject form

Event Management
Screen 1: Event List
- Filter bar
- Toggle: card grid view / table view
- Card: name, icon, date, venue, status badge, actions
- Table: same columns

Screen 2: Add Event
- Progress stepper, 6 steps
- Grouped form fields per step
- Final step: review layout

Screen 3: Event Calendar
- Month/Week/Day toggle
- Calendar grid with color-coded event blocks
- Side panel on block click
- Mini list beside calendar

Screen 4: Advanced Search
- Search form top
- Results table below
- Export button

Screen 5: Reports
- Filter bar
- KPI cards row
- Bar chart
- Data table below
- Export buttons

Requirement Planning
Screen: Requirement Plans
- Filter bar
- Data table with status badges and actions
- Detail view on row click:
  breakdown table with gap indicator
  action buttons row

Assignment Management
Screen 1: Assignment Dashboard
- KPI cards row
- Fulfillment bar chart
- Donut chart
- Activity feed

Screen 2: Assignments
- Filter bar
- Table with two status badge columns
- Bulk action toolbar
- Export button

Screen 3: Offer Tracking
- Filter bar
- Table with countdown indicator column
- Bulk action toolbar

Screen 4: Reports
- KPI cards
- Bar chart
- Acceptance rate chart
- Export buttons

Shift Roster
Screen 1: All Events Roster
- Table with roster status badge per event

Screen 2: Roster Dashboard
- KPI cards
- Coverage heatmap or bar chart
- Quick action buttons

Screen 3: Roster Batches
- Table with status badges
- Create button top right

Screen 4: Roster Grid
- Matrix grid: volunteers as rows, shifts as columns
- Color-coded cells
- Filter bar above grid
- Export button

Screen 5: Reports
- KPI summary
- Bar chart
- Export buttons

Attendance
Screen 1: Attendance Flow
- Visual horizontal workflow diagram
- Stages with icons, labels, status indicators

Screen 2: Dashboard
- KPI cards row
- Bar chart
- Activity feed

Screen 3: Sessions
- Table with status badges
- Create button
- Open/close toggle action per row

Screen 4: Self Check-in
- QR code display area center
- Instructions panel below
- Live count indicator

Screen 5: Live Check-in
- Search/scan input top
- Confirmation card area
- Recent check-ins list below

Screen 6: Live Check-out
- Same layout as Live Check-in

Screen 7: Supervisor Marking
- Table with status dropdown per row
- Notes column
- Bulk action toolbar
- Submit button bottom right

Screen 8: Attendance List
- Filter bar
- Full data table with status badges
- Export button

Screen 9: Reports
- KPI cards
- Trend line chart
- Breakdown table
- Export buttons

Payment and Rewards
Screen 1: Stipend Rules
- Table with status badges
- Create button

Screen 2: Allowance Types
- Table with status badges
- Add button

Screen 3: Allowance Rules
- Table with status badges
- Create button

Screen 4: Payout Batches
- Table with status badges
- Create and Approve actions

Screen 5: Payment History
- Filter bar
- Table with status badges
- Export button

Screen 6: TDS Certificates
- Table with certificate status
- Generate and Download actions

Screen 7: Gateway Settings
- Configuration form
- Masked key fields
- Toggle for sandbox/live mode
- Save and Test connection buttons

Communications
Screen 1: Send Messages
- Recipient selector left panel
- Channel selector
- Message composer center
- Preview panel right
- Schedule toggle with picker
- Action buttons bottom

Screen 2: Sent Messages
- Filter bar
- Table with delivery and read count columns
- Expandable row for delivery detail

Reports and Analytics
Screen: Event-wise Volunteer Attendance
- Filter bar
- KPI cards row
- Bar chart
- Line chart
- Data table
- Export buttons
