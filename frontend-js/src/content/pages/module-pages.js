"use client";

import { ModulePageShell } from "@/components/admin/ModulePageShell";
import { StatusPill } from "@/components/admin/StatusBadge";
import {
  pmsHotels, pmsHotelConfigModes, pmsRoomTypes, pmsRoomsList, pmsRatePlans, pmsAgentRates,
  pmsGroups, pmsGuests, pmsHousekeeping, pmsFolios, pmsMealPlanTypes, pmsFoodPlansConfigured,
  pmsStaff, pmsReports, pmsAiModules, pmsGuestAppChat, pmsSubscriptionPlans,
} from "@/lib/pms-mock-data";
import { adminUsers, auditLogs, notifications, backupHistory, devices } from "@/lib/mock-data";
import {
  hotelFormFields, roomTypeFormFields, groupFormFields,
  userFormFields, deviceFormFields,
} from "@/lib/form-configs";

const roomStatus = {
  Occupied: "bg-[#4318FF] text-white", Clean: "bg-[#05CD99] text-white",
  Dirty: "bg-[#FFCE20] text-[#2B3674]", OOO: "bg-[#EE5D50] text-white",
};

export function HotelSetupPage() {
  return (
    <ModulePageShell
      title="Hotel Setup & Configuration"
      description="Hotel master, restaurant mode, GST, currency, timezone, fiscal year"
      tabs={[
        { id: "hotels", label: "Hotel Master", addLabel: "Add Hotel", formFields: hotelFormFields,
          formDescription: "Register a new hotel property with GST and location details",
          mapSubmit: (v) => ({ ...v, hotelType: v.hotelType || "With Restaurant", fiscalYear: "2025-26" }),
          data: pmsHotels, columns: [
          { key: "name", header: "Hotel" }, { key: "city", header: "City" }, { key: "state", header: "State" },
          { key: "hotelType", header: "Type" }, { key: "gstNumber", header: "GST" }, { key: "fiscalYear", header: "FY" },
        ]},
        { id: "modes", label: "Config Modes", data: pmsHotelConfigModes, columns: [
          { key: "feature", header: "Feature" }, { key: "withRestaurant", header: "With Restaurant" }, { key: "withoutRestaurant", header: "Without Restaurant" },
        ]},
      ]}
    />
  );
}

export function RoomsPage() {
  return (
    <ModulePageShell
      title="Room Types & Rooms"
      description="Manage room types, inventory, availability, and floor plan"
      tabs={[
        { id: "types", label: "Room Types", addLabel: "Add Room Type", formFields: roomTypeFormFields,
          mapSubmit: (v) => ({ ...v, baseRate: `₹${Number(v.baseRate).toLocaleString("en-IN")}` }),
          data: pmsRoomTypes, columns: [
          { key: "name", header: "Type" }, { key: "baseRate", header: "Base Rate (₹)" }, { key: "maxOccupancy", header: "Max Occ." },
        ]},
        { id: "rooms", label: "Rooms", addLabel: "Add Room",
          formDescription: "POST /api/v1/rooms — assign room number, type, and floor",
          formFields: [
            { name: "number", label: "Room #", required: true, placeholder: "301", step: 1 },
            { name: "type", label: "Room Type", type: "select", required: true, step: 1,
              options: pmsRoomTypes.map((t) => ({ value: t.name, label: t.name })) },
            { name: "floor", label: "Floor", type: "number", required: true, step: 2 },
            { name: "status", label: "Status", type: "select", step: 2,
              options: Object.keys(roomStatus).map((s) => ({ value: s, label: s })), defaultValue: "Clean" },
          ],
          formStepLabels: {
            1: { title: "Room", description: "Number and type" },
            2: { title: "Location", description: "Floor and status" },
          },
          mapSubmit: (v) => ({ ...v, status: v.status || "Clean" }),
          data: pmsRoomsList, columns: [
          { key: "number", header: "Room #" }, { key: "type", header: "Type" }, { key: "floor", header: "Floor" },
          { key: "status", header: "Status", render: (r) => <StatusPill status={r.status} map={roomStatus} /> },
        ]},
      ]}
    />
  );
}

export function RatesPage() {
  return (
    <ModulePageShell
      title="Rate Plans"
      description="EP, MAP, AP, CP templates and agent/OTA rates"
      tabs={[
        { id: "plans", label: "Rate Plans", data: pmsRatePlans, columns: [
          { key: "code", header: "Code" }, { key: "name", header: "Plan" }, { key: "mealPlan", header: "Meals" }, { key: "note", header: "Note" },
        ]},
        { id: "agents", label: "Agent Rates", data: pmsAgentRates, columns: [
          { key: "agent", header: "Agent" }, { key: "roomType", header: "Room Type" }, { key: "rate", header: "Rate (₹)" },
          { key: "validFrom", header: "From" }, { key: "validTo", header: "To" },
        ]},
      ]}
    />
  );
}

export function GroupsPage() {
  return (
    <ModulePageShell title="Group Bookings" description="Corporate, wedding, and MICE group reservations"
      tabs={[{ id: "groups", label: "Groups", addLabel: "Add Group", formFields: groupFormFields,
        formDescription: "Create a group booking for corporate or event blocks",
        mapSubmit: (v) => ({ ...v, rooms: Number(v.rooms), status: v.status || "Confirmed" }),
        data: pmsGroups, columns: [
        { key: "name", header: "Group" }, { key: "rooms", header: "Rooms" },
        { key: "checkIn", header: "Check-In" }, { key: "status", header: "Status" },
      ]}]}
    />
  );
}

export function GuestsPage() {
  return (
    <ModulePageShell title="Guests & Dietary" description="Guest profiles, dietary preferences, and special requests"
      tabs={[{ id: "guests", label: "Guests", data: pmsGuests, columns: [
        { key: "name", header: "Guest" }, { key: "mobile", header: "Mobile" }, { key: "email", header: "Email" },
        { key: "visits", header: "Visits" },
      ]}]}
    />
  );
}

export function HousekeepingPage() {
  return (
    <ModulePageShell title="Housekeeping" description="Room cleaning status, assignments, and maintenance"
      tabs={[{ id: "hk", label: "Room Status", data: pmsHousekeeping, columns: [
        { key: "room", header: "Room" }, { key: "status", header: "Status" }, { key: "assignedTo", header: "Assigned" }, { key: "priority", header: "Priority" },
      ]}]}
    />
  );
}

export function BillingPage() {
  return (
    <ModulePageShell title="Billing & Folio" description="Guest folios, charges, GST, and settlement"
      tabs={[{ id: "folios", label: "Open Folios", data: pmsFolios, columns: [
        { key: "reservationId", header: "Reservation" }, { key: "guest", header: "Guest" }, { key: "room", header: "Room" },
        { key: "total", header: "Total (₹)" }, { key: "balance", header: "Balance (₹)" }, { key: "status", header: "Status" },
      ]}]}
    />
  );
}

export function FnbPage() {
  return (
    <ModulePageShell title="Food Plans & F&B" description="Meal plans, kitchen counts, and restaurant POS"
      tabs={[
        { id: "plans", label: "Meal Plan Types", data: pmsMealPlanTypes, columns: [
          { key: "code", header: "Code" }, { key: "name", header: "Plan" }, { key: "mealsIncluded", header: "Meals" }, { key: "gst", header: "GST" },
        ]},
        { id: "configured", label: "Configured Plans", data: pmsFoodPlansConfigured, columns: [
          { key: "code", header: "Code" }, { key: "name", header: "Name" }, { key: "adultRate", header: "Adult (₹)" }, { key: "active", header: "Active", render: (r) => r.active ? "Yes" : "No" },
        ]},
      ]}
    />
  );
}

export function GuestAppPage() {
  return (
    <ModulePageShell title="Guest App & IoT" description="Room OTP login, in-room tablet, VoIP, and smart room"
      tabs={[{ id: "modules", label: "Modules", data: pmsGuestAppChat, columns: [
        { key: "from", header: "From" }, { key: "message", header: "Message" }, { key: "time", header: "Time" },
      ]}]}
    />
  );
}

export function StaffPage() {
  return (
    <ModulePageShell title="Staff & Payroll" description="Staff roster, shifts, and payroll integration"
      tabs={[{ id: "staff", label: "Staff", data: pmsStaff, columns: [
        { key: "name", header: "Name" }, { key: "department", header: "Department" }, { key: "role", header: "Role" }, { key: "status", header: "Status" },
      ]}]}
    />
  );
}

export function ReportsPage() {
  return (
    <ModulePageShell title="Reports" description="Occupancy, revenue, GST, and audit reports"
      tabs={[{ id: "reports", label: "Available Reports", data: pmsReports, columns: [
        { key: "name", header: "Report" }, { key: "type", header: "Type" }, { key: "lastRun", header: "Last Run" },
      ]}]}
    />
  );
}

export function AiFeaturesPage() {
  return (
    <ModulePageShell title="AI Features" description="Smart rate suggestions, demand forecast, and sentiment analysis"
      tabs={[{ id: "ai", label: "AI Modules", data: pmsAiModules, columns: [
        { key: "module", header: "Module" }, { key: "feature", header: "Feature" }, { key: "status", header: "Status" },
      ]}]}
    />
  );
}

export function UsersPage() {
  return (
    <ModulePageShell title="Admin Users" description="Staff management with username, MPIN, email, and screen privileges"
      tabs={[{ id: "users", label: "Users", addLabel: "Add User", formFields: userFormFields,
        formDescription: "Create a staff account with username, MPIN, and role",
        mapSubmit: (v) => ({ ...v, status: "Active", lastLogin: "—" }),
        data: adminUsers, columns: [
        { key: "fullName", header: "Name" }, { key: "username", header: "Username" }, { key: "role", header: "Role" },
        { key: "designation", header: "Designation" }, { key: "status", header: "Status" },
      ]}]}
    />
  );
}

export function DevicesPage() {
  return (
    <ModulePageShell title="Android Devices" description="Register, sync, and lock connected Android devices"
      tabs={[{ id: "devices", label: "Devices", addLabel: "Register Device", formFields: deviceFormFields,
        mapSubmit: (v) => ({ ...v, batteryStatus: 100, status: "Active", lastSync: new Date().toLocaleString("en-IN") }),
        data: devices, columns: [
        { key: "deviceName", header: "Device" }, { key: "deviceId", header: "ID" }, { key: "assignedUser", header: "User" },
        { key: "batteryStatus", header: "Battery %" }, { key: "status", header: "Status" },
      ]}]}
    />
  );
}

export function AuditPage() {
  return (
    <ModulePageShell title="Audit Logs" description="Login, reservation, billing, and device activity"
      tabs={[{ id: "logs", label: "Activity Log", data: auditLogs, columns: [
        { key: "timestamp", header: "Time" }, { key: "user", header: "User" }, { key: "action", header: "Action" },
        { key: "module", header: "Module" }, { key: "details", header: "Details" },
      ]}]}
    />
  );
}

export function NotificationsPage() {
  return (
    <ModulePageShell title="Notifications" description="Subscription, system, device, and backup alerts"
      tabs={[{ id: "notifs", label: "Notifications", data: notifications, columns: [
        { key: "title", header: "Title" }, { key: "message", header: "Message" }, { key: "type", header: "Type" },
        { key: "timestamp", header: "Time" }, { key: "read", header: "Read", render: (r) => r.read ? "Yes" : "No" },
      ]}]}
    />
  );
}

export function BackupPage() {
  return (
    <ModulePageShell title="Backup & Recovery" description="Manual, scheduled, and cloud backups"
      tabs={[{ id: "backups", label: "Backup History", data: backupHistory, columns: [
        { key: "type", header: "Type" }, { key: "timestamp", header: "Time" }, { key: "size", header: "Size" }, { key: "status", header: "Status" },
      ]}]}
    />
  );
}
