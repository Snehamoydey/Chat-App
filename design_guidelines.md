# Design Guidelines: Real-Time Chat Application

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern chat platforms (Slack, Discord, Telegram) while creating a distinct identity. The design prioritizes clarity, efficiency, and real-time feedback in communication flows.

**Core Principles**:
- Message-first interface with minimal distractions
- Clear visual hierarchy between sent/received messages
- Instant visual feedback for real-time interactions
- Scannable message history with strong typographic contrast

---

## Layout System

**Spacing Framework**: Use Tailwind units of **2, 4, 8, 12, and 16** for consistent vertical and horizontal rhythm.

**Main Application Structure**:

**Three-Panel Layout** (Desktop):
1. **Left Sidebar** (w-64): User list, room selection, presence indicators
2. **Main Chat Area** (flex-1): Message history, scrollable feed
3. **Right Info Panel** (w-56, collapsible): Room details, member list

**Responsive Breakpoints**:
- Mobile: Single-panel view with bottom navigation
- Tablet (md:): Two-panel (sidebar + chat)
- Desktop (lg:): Full three-panel layout

**Chat Container**:
- Max width: Full viewport width
- Message area: `max-w-4xl mx-auto` for optimal reading
- Vertical spacing between messages: `space-y-3`
- Padding around chat area: `px-4 md:px-8`

---

## Typography

**Font Families**:
- Primary: Inter (Google Fonts) - body text, messages, UI elements
- Monospace: JetBrains Mono - timestamps, system messages

**Text Hierarchy**:
- **Message Content**: text-base (16px), font-normal
- **Sender Names**: text-sm (14px), font-semibold
- **Timestamps**: text-xs (12px), font-normal, monospace
- **Section Headers**: text-lg (18px), font-semibold
- **User Status**: text-xs (12px), font-medium
- **Input Field**: text-base (16px), font-normal

**Line Heights**:
- Message content: leading-relaxed (1.625)
- UI elements: leading-normal (1.5)
- Compact lists: leading-tight (1.25)

---

## Component Library

### 1. Authentication Screens

**Login/Register Pages**:
- Centered card layout: `max-w-md mx-auto mt-20`
- Card padding: `p-8`
- Form spacing: `space-y-6`
- Input fields: Full width with `h-12`, `px-4`, rounded-lg
- Submit button: Full width, `h-12`, rounded-lg, font-semibold
- Toggle link between login/register: text-sm, centered below form

### 2. Navigation & Sidebar

**Left Sidebar Structure**:
- Header area: `h-16` with app branding
- Room/User list: Scrollable area with `space-y-1`
- Each item: `h-12`, `px-4`, rounded-md, flex items-center
- Active state: Distinct treatment (will be styled later)
- Presence indicators: `w-3 h-3` rounded-full, positioned absolute on avatars

**User Presence Indicators**:
- Online: Solid circle
- Away: Ring outline
- Offline: No indicator

### 3. Message Components

**Message Bubble Structure**:

**Received Messages** (left-aligned):
```
- Container: flex items-start, gap-3
- Avatar: w-10 h-10, rounded-full
- Content wrapper: flex-1
- Sender name + timestamp: flex items-baseline gap-2
- Message bubble: inline-block, px-4 py-2, rounded-2xl, rounded-tl-sm
- Max width: max-w-lg
```

**Sent Messages** (right-aligned):
```
- Container: flex items-start justify-end, gap-3
- Content wrapper: flex-1, flex flex-col items-end
- Timestamp: text-right
- Message bubble: inline-block, px-4 py-2, rounded-2xl, rounded-tr-sm
- Max width: max-w-lg
```

**System Messages** (centered):
- Text-center, text-sm, opacity-60
- Padding: py-4
- Used for: "User joined", "User left", timestamps

### 4. Message Input Area

**Fixed Bottom Input**:
- Height: `h-20`
- Padding: `px-4 md:px-8`
- Border top: 1px solid
- Contains: Textarea + Send button in flex layout
- Textarea: `min-h-12 max-h-32`, auto-resize, rounded-xl, px-4 py-3
- Send button: `w-12 h-12`, rounded-full, icon-only (positioned right)

### 5. User List Panel

**Right Panel Structure**:
- Header: `h-16`, room name, member count
- Member list: Scrollable, `space-y-2`
- Each member: flex items-center, `h-10`, gap-3
- Avatar: `w-8 h-8`, rounded-full
- Name + status: flex-1, truncate

### 6. Empty States

**No Messages State**:
- Centered in chat area
- Icon: `w-16 h-16`
- Heading: text-xl, font-semibold, mt-4
- Description: text-sm, opacity-60, mt-2
- Max width: `max-w-sm`

### 7. Loading States

**Message Loading**:
- Pulse animation on message skeletons
- Skeleton structure matches message bubbles
- Height: `h-16` for each skeleton
- Space between: `space-y-3`

---

## Interactive Elements

### Buttons

**Primary Action** (Send, Submit):
- Height: `h-12`, padding: `px-6`
- Border radius: rounded-lg
- Font: font-semibold

**Secondary Action** (Cancel, Back):
- Height: `h-12`, padding: `px-6`
- Border radius: rounded-lg
- Border: 1px solid

**Icon Button** (Send message):
- Square: `w-12 h-12`
- Border radius: rounded-full
- Icon size: `w-5 h-5`

### Form Inputs

**Text Input**:
- Height: `h-12`
- Padding: `px-4`
- Border radius: rounded-lg
- Border: 1px solid
- Focus state: ring-2

**Textarea** (Message input):
- Min height: `min-h-12`
- Max height: `max-h-32`
- Padding: `px-4 py-3`
- Border radius: rounded-xl
- Resize: vertical

---

## Icons

**Icon Library**: Heroicons (via CDN)

**Icon Usage**:
- Send message: Paper airplane icon (w-5 h-5)
- User presence: Circle (w-3 h-3)
- Menu toggle: Bars icon (w-6 h-6)
- User avatar placeholder: User icon (w-6 h-6)
- Settings: Cog icon (w-5 h-5)
- Logout: Arrow-right-on-rectangle (w-5 h-5)

---

## Animations

**Minimal Animation Strategy**:
- **Message arrival**: Subtle fade-in + slide-up (150ms ease-out)
- **Typing indicator**: Pulsing dots (3 circles with staggered animation)
- **Presence change**: Smooth transition on indicator (300ms)
- **Auto-scroll**: Smooth scroll behavior on new messages

**No Animations For**:
- Button hovers
- Message bubbles
- Navigation changes
- Panel toggles

---

## Images

**Profile Avatars**:
- Circular images: w-10 h-10 (messages), w-8 h-8 (user list)
- Fallback: User icon in solid circle background
- Image fit: object-cover

**No Hero Images**: Chat applications are utility-focused and don't require hero sections.

---

## Accessibility

- All interactive elements minimum touch target: 44x44px
- Form labels: Explicit labels for all inputs (can be visually hidden)
- Focus indicators: Visible on all interactive elements (ring-2)
- Message timestamps: Time element with datetime attribute
- Presence indicators: Accompanied by aria-label
- Auto-scroll: Respects prefers-reduced-motion
- Input placeholders: Not relied upon as sole instruction