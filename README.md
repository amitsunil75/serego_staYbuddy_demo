# Staybuddy Hotel Front Office Admin Panel

> **Repository:** [staybuddy_front_office_demo](https://github.com/amitsunil75/staybuddy_front_office_demo)

A modern **Hotel Front Office Administration Panel** for managing hotel operations, subscriptions, systems, devices, user access, and reservations.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend (full) | Next.js 16, React 19, TypeScript, Tailwind CSS v4, ShadCN UI |
| Frontend (scaffold) | Next.js 16, React 19, **JavaScript only**, Tailwind CSS v4, **Zustand** |
| Backend | NestJS, Node.js (demo API) |
| Auth | MPIN login + role-based screen access (RBAC) |

## Project Structure

```
staybuddy_front_office_demo/
├── frontend/          # Full TypeScript admin panel (all modules)
│   └── src/
│       ├── app/admin/           # All admin routes
│       ├── components/admin/    # Shared admin components
│       ├── components/calendar/ # Reservation calendar
│       └── lib/                 # Types, mock data, permissions
├── frontend-js/       # JavaScript port — all 29 modules + Zustand
│   └── src/
│       ├── app/admin/           # All admin routes (29 modules)
│       ├── app/login/           # MPIN login screen
│       ├── components/forms/    # Materio forms + reservation wizards
│       ├── components/calendar/ # Gantt reservation calendar
│       └── store/               # Zustand auth + toast stores
└── backend/           # NestJS API (JWT, RBAC, WebSockets)
```

## Getting Started

### Full Admin Panel (TypeScript)

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000/admin](http://localhost:3000/admin)

### JavaScript Frontend (full parity with `frontend`)

A **JavaScript-only** port of the full admin panel with **Zustand** state management — all 29 modules, same routes under `/admin`, no TypeScript.

```bash
cd frontend-js
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login) → [http://localhost:3000/admin](http://localhost:3000/admin)

### Backend (optional)

```bash
cd backend
npm install
npm run start:dev
```

API runs at [http://localhost:3001/api](http://localhost:3001/api)

## Front Office Modules (29 screens)

All modules are available in both `frontend` (TypeScript) and `frontend-js` (JavaScript + Zustand) under `/admin`.

### Overview

| # | Module | Route | Description |
|---|--------|-------|-------------|
| 1 | **Dashboard** | `/admin` | Hotel info, subscription status, system health, occupancy KPIs |
| 2 | **Reservation Calendar** | `/admin/calendar` | Gantt-style room timeline — 1-week / 2-week views, type colors, status rings |
| 3 | **Reservations** | `/admin/reservations` | Manage bookings by type (PAY, VIP, CORP, OTA, AGENT, GROUP, COMP, WALKIN) |

### Hotel Setup

| # | Module | Route | Description |
|---|--------|-------|-------------|
| 4 | **Hotel Setup** | `/admin/hotel-setup` | Hotel master, restaurant mode, GST, currency, timezone, fiscal year |
| 5 | **Rooms** | `/admin/rooms` | Room types, inventory, floor plan, HK status |
| 6 | **Rate Plans** | `/admin/rates` | EP, MAP, AP, CP templates; agent and OTA rates |

### Operations

| # | Module | Route | Description |
|---|--------|-------|-------------|
| 7 | **Check-In / Check-Out** | `/admin/checkin-checkout` | Arrivals, in-house, departures; new & quick reservation wizards |
| 8 | **Group Bookings** | `/admin/groups` | Corporate, wedding, and MICE group blocks |
| 9 | **Guests & Dietary** | `/admin/guests` | Guest profiles, dietary preferences, special requests |
| 10 | **Front Desk** | `/admin/frontdesk` | Room rack, walk-in reservations, vacancy stats |
| 11 | **Housekeeping** | `/admin/housekeeping` | Room cleaning status, assignments, maintenance |

### Finance & F&B

| # | Module | Route | Description |
|---|--------|-------|-------------|
| 12 | **Billing & Folio** | `/admin/billing` | Guest folios, charges, GST, settlement |
| 13 | **Payments & GST** | `/admin/payments` | UPI, Razorpay, refunds, GST slabs |
| 14 | **Food Plans & F&B** | `/admin/fnb` | Meal plans (EP, CP, MAP, AP), kitchen counts, restaurant POS |

### Guest Experience

| # | Module | Route | Description |
|---|--------|-------|-------------|
| 15 | **Guest App & IoT** | `/admin/guest-app` | Room OTP login, in-room tablet, VoIP, smart room |

### HR & Reports

| # | Module | Route | Description |
|---|--------|-------|-------------|
| 16 | **Staff & Payroll** | `/admin/staff` | Staff roster, shifts, payroll integration |
| 17 | **Reports** | `/admin/reports` | Occupancy, revenue, GST, and audit reports |
| 18 | **AI Features** | `/admin/ai-features` | Smart rate suggestions, demand forecast, sentiment analysis |

### Administration

| # | Module | Route | Description |
|---|--------|-------|-------------|
| 19 | **Admin Users** | `/admin/users` | Staff accounts — username, MPIN, email, screen privileges |
| 20 | **Permissions** | `/admin/permissions` | Role-based access control (module-level checkboxes) |
| 21 | **Systems** | `/admin/systems` | Front-office workstations — IP, TeamViewer, app version |
| 22 | **Android Devices** | `/admin/devices` | Register, sync, and lock connected Android tablets |
| 23 | **Settings** | `/admin/settings` | Subscription plans, license keys, payments, auto-renewal |
| 24 | **Security** | `/admin/security` | 2FA, password policy, session timeout, IP restriction |
| 25 | **Audit Logs** | `/admin/audit` | Login, reservation, billing, and device activity |
| 26 | **Notifications** | `/admin/notifications` | Subscription, system, device, and backup alerts |
| 27 | **Backup & Recovery** | `/admin/backup` | Manual, scheduled, and cloud backups |

### Developer & Account

| # | Module | Route | Description |
|---|--------|-------|-------------|
| 28 | **Design System** | `/admin/dev/theme` | StayBuddy color tokens and UI primitives |
| 29 | **Profile Settings** | `/admin/profile` | Account details, MPIN change, screen access summary |

### Login (entry point)

| Module | Route | Description |
|--------|-------|-------------|
| **Sign In** | `/login` | Username + 4-digit MPIN authentication |

## Roles

Super Admin · Admin · Manager · Front Office User · Receptionist · Accountant · Auditor

## Demo Credentials

| User | Role | MPIN |
|------|------|------|
| priya.sharma | Super Admin | 4821 |
| rajesh.patel | Manager | 7392 |
| sneha.reddy | Receptionist | 1056 |

Works on both `frontend` and `frontend-js`.

## Reservation Rules

- Advance amount **cannot exceed** the reservation total when creating bookings in the reservation wizards.

## Reservation Calendar

The calendar provides a **room availability timeline** with:

- 1-week and 2-week views
- Color-coded reservation statuses
- Occupancy stats (rooms, rate, active reservations)
- Click-to-view reservation details
- Status filtering and export

# serego_staYbuddy_demo
