# Design Guidelines - Social Commerce Suite

## Design Approach

**Selected Approach**: Design System (Material Design + Ant Design principles)

**Justification**: This is a utility-focused, data-intensive SaaS dashboard for merchant operations. The application requires clear information hierarchy, efficient data display, and reliable patterns that merchants can learn quickly. Material Design's emphasis on clarity and systematic organization combined with Ant Design's enterprise-focused components provides the foundation.

**Key Design Principles**:
1. Clarity over creativity - merchants need to work efficiently
2. Consistent patterns - reduce cognitive load across complex workflows
3. Information density - display critical data without overwhelming
4. Progressive disclosure - complex features revealed when needed

---

## Core Design Elements

### A. Typography

**Font Families**:
- Primary: Inter (via Google Fonts CDN)
- Monospace: JetBrains Mono (for data, IDs, API keys)

**Hierarchy**:
- Page Headers: text-3xl font-semibold (Inter)
- Section Headers: text-xl font-semibold
- Card Titles: text-lg font-medium
- Body Text: text-base font-normal
- Secondary Text: text-sm text-gray-600
- Captions/Labels: text-xs font-medium uppercase tracking-wide
- Data/Metrics: text-2xl font-bold (monospace for IDs/codes)

### B. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** consistently
- Tight spacing: gap-2, p-2 (within components)
- Standard spacing: gap-4, p-4, m-4 (between elements)
- Section spacing: py-8, px-6 (cards, panels)
- Page spacing: p-8, gap-8 (main content areas)
- Large spacing: py-12, gap-16 (between major sections)

**Grid System**:
- Dashboard: Sidebar (w-64 fixed) + Main Content (flex-1)
- Content: max-w-7xl mx-auto px-6
- Cards Grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Forms: max-w-2xl for focused input areas
- Data Tables: Full width with horizontal scroll

**Container Strategy**:
- App Shell: Full viewport height with fixed sidebar
- Content Sections: Generous padding (px-6 py-8)
- Nested Cards: Reduced padding (p-4)

---

## Component Library

### Navigation

**Top Navigation Bar**:
- Height: h-16
- Fixed position with border-b
- Contains: Logo (left), Search (center), Profile/Notifications (right)
- Search: w-96 with icon, rounded-lg

**Sidebar Navigation**:
- Width: w-64 fixed on desktop, drawer on mobile
- Structure: Logo (p-6), Nav Items (py-2 px-4), Bottom Actions
- Nav Items: Text with icon (left), badge for counts, hover expand
- Active state: Background fill, bold text, left border accent
- Groups: Separated by dividers with group labels (text-xs uppercase)

**Breadcrumbs**:
- Below header: text-sm with chevron separators
- Last item: font-medium (current page)

### Dashboard Components

**Stats Cards**:
- Grid layout: 4 columns on desktop, 2 on tablet, 1 on mobile
- Structure: Icon (top-left), Label, Large Number, Trend indicator (% change)
- Padding: p-6
- Border: border rounded-lg
- Icon: Circular background, 12x12 size

**Data Tables**:
- Header: sticky top-0, font-medium, text-sm
- Rows: hover state, p-4 vertical spacing
- Actions: Right-aligned icon buttons
- Pagination: Bottom with page numbers + rows per page selector
- Empty State: Centered illustration + text + CTA button
- Loading: Skeleton rows matching structure

**Product Cards**:
- Image: aspect-square, rounded-t-lg
- Content: p-4 with name, price, stock indicator
- Footer: Status badges + quick actions (edit/delete icons)
- Hover: Subtle lift (shadow increase)

### Forms & Inputs

**Form Layout**:
- Vertical stacking with space-y-6
- Labels: text-sm font-medium mb-2
- Required indicators: Red asterisk
- Help text: text-xs text-gray-600 mt-1

**Input Fields**:
- Height: h-12 for text inputs
- Padding: px-4
- Border: border rounded-lg
- Focus: Ring with 2px offset
- Error state: Red border + error message below
- Prefix/Suffix icons: Positioned absolutely within input

**Buttons**:
- Primary: h-10 px-6 rounded-lg font-medium
- Secondary: Outlined variant
- Text/Ghost: No background, underline on hover
- Icon buttons: w-10 h-10 square
- Loading state: Spinner replacing text
- Disabled: Reduced opacity, cursor-not-allowed

**Dropdowns/Selects**:
- Match input height (h-12)
- Chevron icon right-aligned
- Dropdown panel: max-h-60 overflow-y-auto, rounded-lg, border, shadow-lg
- Options: p-3 hover background
- Multi-select: Chips with remove icon

**Toggles/Switches**:
- Toggle switches for binary options
- Checkboxes for multi-select lists
- Radio for exclusive choices
- All with labels and optional descriptions

### Modals & Overlays

**Modal Dialog**:
- Backdrop: Fixed overlay with blur
- Content: max-w-2xl centered, rounded-xl, p-6
- Header: text-xl font-semibold, close button (top-right)
- Body: max-h-[60vh] overflow-y-auto
- Footer: Buttons right-aligned (Cancel + Primary)

**Slide-over Panel**:
- From right: w-96 or w-1/3
- Full height, shadow-xl
- For detail views, settings, filters
- Close: X button or click outside

**Toasts/Notifications**:
- Position: top-right, stacked
- Types: Success (check icon), Error (x icon), Info (i icon)
- Auto-dismiss: 5 seconds
- Structure: Icon, Message (text-sm), Close button

**Tooltips**:
- Triggered on icon hover
- Small rounded-md with arrow
- Text: text-xs, max-w-xs

### Onboarding Flows

**Step Indicator**:
- Horizontal: Numbered circles connected by lines
- Active: Filled circle
- Complete: Checkmark
- Inactive: Outlined circle

**Wizard Panels**:
- Card-based with clear CTAs
- Progress: Step indicator at top
- Content: Centered with max-w-xl
- Navigation: Back + Continue buttons (bottom)
- Each step: Icon, Heading, Description, Form/Action

### Platform Connection Cards

**OAuth Connection Cards**:
- Structure: Platform logo/icon (left), Status indicator, Connect button
- Connected state: Shows account info + disconnect option
- Grid: 2 columns on desktop
- Visual: Icon in colored circle (brand colors), border, p-6

### Data Visualization

**Charts**:
- Line charts for trends over time
- Bar charts for comparisons
- Donut charts for distribution
- Legend: Below or right-side
- Tooltips on hover with exact values
- Height: h-64 to h-80

**Metrics Display**:
- Large numbers (text-3xl) with labels above
- Trend arrows and percentages
- Sparklines for micro-trends (inline)

---

## Page-Specific Guidelines

### Marketing/Landing Page

**Hero Section**:
- Height: min-h-[600px]
- Structure: Split 50/50 (text left, visual right)
- Headline: text-5xl font-bold max-w-xl
- Subheadline: text-xl text-gray-600 mt-4
- CTAs: mt-8, primary + secondary buttons side-by-side
- Visual: Product screenshot or illustration

**Features Section**:
- Grid: 3 columns
- Each feature: Icon (top), Heading (text-xl), Description (text-base)
- Padding: py-20
- Icons: Use Heroicons, 48px size, colored circular backgrounds

**Social Proof**:
- Logo cloud: 6-8 merchant logos, grayscale, grid
- Testimonials: 3-column cards with quote, avatar, name, role
- Stats: 4 metric cards showing user count, syncs, orders processed

**Pricing Section**:
- Cards: 3 tiers side-by-side
- Structure: Name, Price (large), Features list, CTA button
- Recommended tier: Border accent, "Most Popular" badge

**Footer**:
- 4 columns: Product, Company, Resources, Legal
- Bottom bar: Logo, copyright, social icons

### Dashboard Home

**Layout**:
- Stats row: 4 cards (total products, orders, revenue, sync status)
- Recent activity: Table with last 10 events
- Quick actions: Card with button grid (Add Product, Sync Now, View Orders)
- Charts: 2-column (Revenue trend + Top products)

### Product Catalog Page

**Toolbar**:
- Search bar (left), Filters button, View toggle (grid/list), Add Product button (right)
- Filter panel: Slide-over with checkboxes for categories, price ranges

**Product Grid**:
- Cards with image, name, price, stock, platform badges
- Hover: Quick actions overlay (Edit, Duplicate, Delete)

**List View**:
- Table with columns: Image thumbnail, Name, Price, Stock, Platforms (badges), Actions

### Order Management

**Order List**:
- Table: Order ID, Customer, Date, Total, Status badge, Actions
- Status colors: Pending (yellow), Paid (blue), Fulfilled (green), Cancelled (red)
- Quick filters: Tabs for All, Pending, Paid, Fulfilled

**Order Detail Modal**:
- Header: Order ID + Status
- Sections: Customer info, Product items (table), Payment details, Timeline
- Actions: Update status dropdown, Send notification button

---

## Images

**Landing Page Hero**: 
Modern dashboard screenshot showing the product catalog interface with multiple products, sync status indicators, and clean data visualization. Should convey professionalism and simplicity. Aspect ratio 16:9, positioned on right side of hero split layout.

**Feature Illustrations**:
Simple, icon-based illustrations for each feature section (sync process, multi-platform, payment flow). These should be SVG-based, not photographs.

**Dashboard Placeholders**:
For empty states: Friendly illustrations showing "No products yet" with upload/sync action prompts. Keep these lightweight and optimistic in tone.

---

## Animations

**Minimal, Purposeful Motion**:
- Page transitions: None (instant)
- Modal entry: Fade + slight scale (200ms)
- Button hover: Background color transition (150ms)
- Loading states: Spinner or skeleton, no elaborate animations
- Toast notifications: Slide in from top-right (300ms)
- Avoid: Parallax, complex scroll-triggered animations, decorative motion