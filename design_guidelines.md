# Karmic Canteen Management System - Design Guidelines

## Design Approach

**Selected Approach:** Design System (Material Design 3)

**Justification:** This is a utility-focused internal employee application prioritizing efficiency, clarity, and daily usability. Material Design 3 provides the perfect foundation with its emphasis on structured information hierarchy, accessible forms, and productivity-focused patterns. The system needs to be reliable, intuitive, and function seamlessly for daily meal management tasks.

**Key Design Principles:**
1. **Clarity First:** Every interaction should be immediately understandable
2. **Efficiency:** Minimize steps to complete meal selection tasks
3. **Trust & Reliability:** Professional appearance that employees trust for daily use
4. **Accessibility:** Ensure all employees can use the system comfortably

---

## Typography

**Font Family:**
- Primary: 'Inter' (Google Fonts) - Clean, professional, excellent readability
- Secondary: System font stack as fallback

**Type Scale:**
- **Headings:**
  - H1 (Page Titles): 32px / 2rem, font-weight 700, line-height 1.2
  - H2 (Section Titles): 24px / 1.5rem, font-weight 600, line-height 1.3
  - H3 (Card Headers): 18px / 1.125rem, font-weight 600, line-height 1.4
  
- **Body Text:**
  - Large: 16px / 1rem, font-weight 400, line-height 1.5
  - Regular: 14px / 0.875rem, font-weight 400, line-height 1.6
  - Small: 12px / 0.75rem, font-weight 400, line-height 1.5

- **Labels & Buttons:**
  - Button Text: 15px / 0.9375rem, font-weight 500, uppercase tracking
  - Form Labels: 14px / 0.875rem, font-weight 500
  - Helper Text: 12px / 0.75rem, font-weight 400

---

## Layout System

**Spacing Primitives (Tailwind Units):**
- Core spacing set: `2, 3, 4, 6, 8, 12, 16, 20, 24`
- Most common: `p-4`, `m-6`, `gap-4`, `space-y-6`
- Card padding: `p-6` on desktop, `p-4` on mobile
- Section spacing: `py-12` to `py-16`

**Container & Grid:**
- Max-width: `max-w-7xl` for main container (1280px)
- Form containers: `max-w-md` (448px) for login/registration
- Content areas: `max-w-4xl` (896px) for meal selection interfaces
- Grid patterns: Use 2-3 column grids for meal cards on desktop, single column on mobile

**Responsive Breakpoints:**
- Mobile: Default (< 640px)
- Tablet: `md:` (768px+)
- Desktop: `lg:` (1024px+)

---

## Component Library

### Navigation Components

**Top Navigation Bar:**
- Fixed header with company branding (Karmic Solutions logo)
- User profile dropdown (right-aligned)
- Height: `h-16`
- Shadow: `shadow-md` for depth
- Includes: Notification bell icon with badge, user avatar, logout option

**Tab Navigation (Daily/Weekly Toggle):**
- Segmented control style with pill indicator
- Active state: filled background, inactive: outlined
- Centered on page below header

### Form Components

**Input Fields:**
- Material Design outlined style
- Height: `h-12`
- Border radius: `rounded-lg`
- Padding: `px-4`
- Focus state: border thickness increases, add focus ring
- Error state: red border with error message below (text-sm)
- All inputs include floating labels

**Registration Form:**
- Single column layout, `max-w-md` centered
- Fields: Employee ID, Name, Phone Number, Email (with @karmicsolutions.com validation indicator), Password
- Password field with show/hide toggle icon
- Form spacing: `space-y-4`

**Login Form:**
- Simplified two-field form (Email, Password)
- "Remember me" checkbox
- "Forgot password?" link (text-sm, right-aligned)
- Primary action button below

### Selection Components

**Work Mode Cards (WFH / On-site):**
- Large tappable cards in 2-column grid on desktop
- Card size: Minimum `h-32`
- Icon at top, label below
- Hover state: subtle elevation increase
- Selected state: border accent with checkmark indicator

**Meal Selection Cards:**
- Organized by meal time (Breakfast, Lunch, Snacks, Dinner)
- Each meal time as expandable section with chevron indicator
- Menu items displayed as checkbox list within each section
- Item format: Checkbox + Item name + Description (if any)
- Spacing between sections: `space-y-4`

### Action Components

**Primary Button:**
- Height: `h-12`
- Padding: `px-8`
- Border radius: `rounded-lg`
- Font weight: 500, uppercase letter-spacing
- Full width on mobile, auto width on desktop
- Hover: subtle scale transform, deeper shadow

**Secondary Button:**
- Outlined style with transparent background
- Same dimensions as primary
- Hover: light background fill

**Icon Buttons (Edit/Delete):**
- Circular, `w-10 h-10`
- Icon-only with tooltip on hover
- Delete: Red accent on hover
- Edit: Primary color accent

### Display Components

**Summary Cards:**
- Used for displaying selected meals before confirmation
- Card with `p-6`, `rounded-xl`, subtle shadow
- Header with meal time
- List of selected items
- Edit icon button in header

**Notification Badge:**
- Small circular badge on notification bell
- Shows count of unread notifications
- Position: Absolute top-right of icon

**Status Indicators:**
- Chip-style badges for meal submission status
- "Submitted", "Pending", "Locked" states
- Small size: `px-3 py-1`, `rounded-full`

### Modal/Dialog Components

**Confirmation Dialog:**
- Used for delete confirmations
- Centered overlay with backdrop blur
- Max width: `max-w-sm`
- Content padding: `p-6`
- Actions: Cancel (secondary) + Confirm (danger for delete)

**Notification Panel (Slide-in):**
- Slides from right side
- Width: `w-80` on desktop, full-width on mobile
- Shows list of meal entry reminders with timestamps
- Dismissible with close button

---

## Page-Specific Layouts

### Registration/Login Pages
- Centered single-column layout
- Company branding/logo at top
- Form card with `shadow-lg`, `rounded-2xl`
- Background: subtle gradient or pattern
- Toggle between Login/Register at bottom

### Dashboard/Home (After Login)
- Welcome header with user name and date
- Mode selection (Daily/Weekly) as prominent cards
- Quick stats: "Upcoming meals", "This week's selections"
- Recent notifications section below

### Daily Meal Selection Page
- Sticky header showing date and countdown to 9pm deadline
- Work mode selection at top (WFH/On-site cards)
- Meal selection sections (collapsible accordions)
- Floating action button or bottom bar with "Submit" button
- Edit mode: Same layout with pre-populated selections, add delete option

### Weekly Meal Selection Page
- Calendar week view at top (Mon-Sun)
- Day selector tabs
- Per-day meal selection interface (reuses daily components)
- Summary sidebar showing entire week at a glance (desktop)
- Bulk actions: "Clear week", "Copy previous week"

---

## Images

**Hero/Header Images:** Not applicable - this is a utility application focused on functionality

**Supporting Graphics:**
- Food category icons for meal types (Breakfast: sunrise icon, Lunch: utensils, Snacks: cookie, Dinner: moon/plate)
- Empty state illustration when no meals selected (friendly food-related illustration)
- Success confirmation illustration (checkmark with food elements)

**Icon Set:** Material Icons (via CDN) for consistency with design system

---

## Micro-interactions

**Button Press:** Quick scale-down (0.98) on tap
**Card Selection:** Smooth border and shadow transition (200ms)
**Form Validation:** Real-time validation with smooth error message fade-in
**Submission Success:** Checkmark animation with confetti effect (subtle)
**Deadline Warning:** Pulsing notification badge when approaching 9pm cutoff

---

## Accessibility

- All interactive elements minimum `44px` tap target
- Form inputs with associated labels (aria-label where needed)
- Keyboard navigation support throughout
- Focus indicators visible on all interactive elements
- Error messages announced to screen readers
- High contrast mode support
- Consistent focus ring: `ring-2 ring-offset-2`