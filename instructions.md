# Budget App - Project Instructions

## Overview

You are senior react native engineer with 15 years experience, you design mobile apps that a re user friendly and have great visual design. You are designing a mobile app for budget tracking. This app allows users to manage their monthly budgets, track expenses, manage savings and debts, and make payments via M-Pesa or record expenses paid elsewhere. The users should create a budget for every month and record those expenses or pay via the app.

## Core Design Principles

1. **Great UX**: Design with UX in mind that someone will be using this very much and will need to pay everywhere, it should be very quick to pay
2. **Visual & Intuitive**: Use cards, colors, icons, and progress bars instead of tables and rows.
3. **Simple & Clean**: Avoid clutter. Each screen should have a clear purpose.
4. **Touch-Friendly**: Large tap targets, swipe gestures, bottom sheets for modals.

## App Structure

### Main Tabs (Bottom Navigation)

- **Home**: Shows budget summary, expenses, savings, and debts
- **Wallet**: Shows payment sources , allow users to deposit

### Header Components

- **Month Switcher**: Left/right arrows to navigate between months
- **Invite Button**: users icon to invite partner
- **Calendar Button**: Calendar icon for quick date access

## Key Features

### 1. Budget Overview

- **Top Card**: Emphasizes "Spent vs Remaining" (not total income)
  - Income shown but de-emphasized
  - Large numbers for Spent and Remaining side-by-side
  - Percentages for quick understanding
- **Savings & Debts Section**:
  - Green section for savings with total and breakdown
  - Red section for debts with total and breakdown
  - Icons for each item
- **Expense Categories**:
  - Separated into Fixed and Variable expenses
  - Each category card shows:
    - Icon and name
    - Spent vs Budgeted amount
    - Progress bar (green < 80%, orange 80-100%, red > 100%)
    - "Pay" button on the right

### 2. Payment Workflows

#### Workflow A: Pay from Specific Category

1. User taps "Pay" button on expense card
2. Modal offers two options:
   - **Pay via M-Pesa** (green gradient button)
   - **Record Payment** (white button with border)
3. Full-screen payment form opens with:
   - Category info and budget context at top
   - Large amount input (with "KES" prefix)
   - Payment method radio - MPesa preselected
   - Radio button with Paybill / Till / Pochi
   - If Paybill -> show paybill number , and account number
   - If paybill name is found, then show merchant name
   - If Till -> show till number-> if till is shown show merchant name
   - If Pochi -> show mobile number
   - Optional note field
   - Payment summary box
   - Action button (green for M-Pesa, blue for recording)

#### Workflow B: General Payment Allocation

1. User taps center "+" button in bottom nav
2. "Allocate Payment" screen opens showing:
   - Total payment amount at top (updates live)
   - List of all expense categories with checkboxes
   - When category selected, amount input appears
   - Shows budget context for each category
   - "Done" button to complete allocation

### 3. Partner Sharing

- Purple users icon in header
- Modal allows inviting partner by email

## Budget Data Structure

### Income

- Income 1: Primary income source
- Income 2: Secondary income source
- Other Income: Additional sources
- Total: Sum of all income

### Savings

-list with attrs - name, an icon and amount

### Debts

- List of debts (Each has Name, Amount and Icon)
-

### Expense Categories

Fixed Expenses:

- 🙏 Tithe / Religious Giving
- 🏠 Rent / Mortgage
- 📶 Internet & Utilities
- 💑 Dates / Family Outings
- 📚 Books / Learning Materials
- 🚌 Transport (commuting, school runs, errands)
- 🚗 Car Costs (insurance, loan repayment, parking)
- 🏥 Medical Insurance / Regular Medical Costs
- 🤲 Offerings / Charitable Giving
- 💳 Loan Repayments / Sacco Contributions

- User can add new ones by entering (name, amount and icon)

Variable Expenses:

- 🏠 Household Utilities (water, electricity, gas, garbage)
- 🛒 Groceries & Market Shopping
- 🚌 Transport & Fuel (matatu, boda, car fuel)
- 📱 Airtime & Internet
- 💇 Personal Care (hair, barber, cosmetics)
- 🏥 Medical & Health Expenses
- 🎬 Entertainment & Leisure (movies, outings, subscriptions)
- 🎓 Education & School-related costs (exams, books, fees top-up)
- 🙏 Giving/Charity & Social Obligations (harambees, church, family support)
- 👕 Clothing & Laundry

Each expense has:

- Name, Icon (emoji), Budgeted amount, Spent amount

## UI Components & Styling

### Colors

- Primary Green: bg-[rgb(57,185,96)] to bg-[rgb(47,160,83)] (use for main branding & gradients)
- Success Green (M-Pesa): keep same as primary, or slightly darker → bg-[rgb(40,140,72)]
- Warning Orange: bg-orange-500 (for 80–100% budget)
- Danger Red: bg-red-500 (for over budget)
- Purple (Sharing features): bg-purple-500 to bg-purple-600

## Card Styles

- Background: `bg-white`
- Border radius: `rounded-2xl` or `rounded-3xl`
- Shadow: `shadow-sm` or `shadow-lg`
- Padding: `p-4` or `p-6`

---

## Buttons

- **Primary**: `bg-[rgb(57,185,96)] hover:bg-[rgb(47,160,83)] text-white rounded-xl` or `rounded-full`
- **Pay Buttons**: `px-4 py-2 bg-[rgb(57,185,96)] text-white rounded-full`
- **Active state**: `active:scale-95` or `active:scale-98` + `transition-all duration-200`

---

## Progress Bars

- **Container**: `bg-gray-200 rounded-full h-2`
- **Fill Colors (based on percentage):**
  - ✅ 0–79% → `bg-[rgb(57,185,96)]` _(primary green)_
  - ⚠️ 80–100% → `bg-orange-500` _(warning)_
  - ⛔ Over 100% → `bg-red-500` _(danger)_
- **Smooth transition**: `transition-all duration-500`
-

## User Interactions

### Tapping Expense Card

- Tap main card area: View expense details (modal with budget info)
- Tap "Pay" button: Opens payment method selection

### Payment Flow

- Clear visual feedback at each step
- Disable buttons until required fields are filled
- Show budget context to prevent overspending
- Confirmation before completing payment

### Month Navigation

- Swipe or tap arrows to change months
- Each month has separate budget data
- Clear indication of current month

## Key Behaviors

1. **Never use localStorage or sessionStorage** - Use React state only
2. **Mobile gestures**: Active states on touch (active:scale-\*)
3. **Progressive disclosure**: Show details only when needed
4. **Contextual actions**: Actions appear near relevant content
5. **Validation**: Disable actions until valid input provided
6. **Visual feedback**: Color coding, animations, progress indicators

## Technical Notes

- Built with ReactNative and with Tailwind CSS
- Uses lucide-react for icons
- All modals slide up from bottom (animate-slide-up)
- Full-screen forms for payment flows
- State management via useState hooks
- Currency format: Always use .toLocaleString() for numbers

## Future Enhancements to Consider

- Transaction history per category
- Export budget reports
- Budget templates
- Recurring expenses automation
- Payment reminders
- Multi-currency support
- Receipt photo uploads
- Budget vs actual analysis charts
