import { pmsRoomTypes } from "@/lib/pms-mock-data";

export const roomTypeOptions = pmsRoomTypes.map((t) => ({ value: t.name, label: t.name }));
export const roomStatusOptions = ["Clean", "Dirty", "Occupied", "OOO", "Inspected"].map((s) => ({ value: s, label: s }));
export const roleOptions = ["Super Admin", "Admin", "Manager", "Receptionist", "Accountant", "Auditor"].map((r) => ({ value: r, label: r }));
export const paymentModeOptions = ["Cash", "UPI", "Card", "NEFT", "Razorpay"].map((m) => ({ value: m, label: m }));

export const hotelFormFields = [
  { name: "name", label: "Hotel Name", required: true, placeholder: "Grand Staybuddy Hotel" },
  { name: "city", label: "City", required: true, placeholder: "Mumbai" },
  { name: "state", label: "State", required: true, placeholder: "Maharashtra" },
  { name: "gstNumber", label: "GST Number", placeholder: "27AABCU9603R1ZM" },
  { name: "hotelType", label: "Hotel Type", type: "select", options: [{ value: "With Restaurant", label: "With Restaurant" }, { value: "Without Restaurant", label: "Without Restaurant" }] },
];

export const roomTypeFormFields = [
  { name: "name", label: "Type Name", required: true, placeholder: "Deluxe King" },
  { name: "baseRate", label: "Base Rate (₹)", type: "number", required: true, placeholder: "6500" },
  { name: "maxOccupancy", label: "Max Occupancy", type: "number", required: true, placeholder: "3" },
];

export const roomFormFields = [
  { name: "number", label: "Room Number", required: true, placeholder: "301" },
  { name: "type", label: "Room Type", type: "select", required: true, options: roomTypeOptions },
  { name: "floor", label: "Floor", type: "number", required: true, placeholder: "3" },
  { name: "status", label: "Status", type: "select", options: roomStatusOptions, defaultValue: "Clean" },
];

export const groupFormFields = [
  { name: "name", label: "Group Name", required: true, placeholder: "TCS Corporate Retreat" },
  { name: "rooms", label: "Number of Rooms", type: "number", required: true },
  { name: "checkIn", label: "Check-In", type: "date", required: true },
  { name: "checkOut", label: "Check-Out", type: "date", required: true },
  { name: "status", label: "Status", type: "select", options: [{ value: "Confirmed", label: "Confirmed" }, { value: "Tentative", label: "Tentative" }], defaultValue: "Confirmed" },
];

export const userFormFields = [
  { name: "fullName", label: "Full Name", required: true },
  { name: "username", label: "Username", required: true, placeholder: "first.last" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "mobile", label: "Mobile", required: true, placeholder: "+91 98765 43210" },
  { name: "role", label: "Role", type: "select", required: true, options: roleOptions },
  { name: "designation", label: "Designation", required: true },
  { name: "mpin", label: "MPIN (4 digits)", required: true, maxLength: 4, inputMode: "numeric", validate: (v) => (!/^\d{4}$/.test(v) ? "MPIN must be 4 digits" : null) },
];

export const deviceFormFields = [
  { name: "deviceName", label: "Device Name", required: true },
  { name: "deviceId", label: "Device ID", required: true, placeholder: "AND-004" },
  { name: "assignedUser", label: "Assigned User", required: true },
  { name: "branch", label: "Branch", placeholder: "Main Lobby" },
];

export const reservationFormFields = [
  { name: "guest", label: "Guest Name", required: true },
  { name: "mobile", label: "Mobile", required: true, placeholder: "+91 98765 00000" },
  { name: "room", label: "Room Number", required: true, placeholder: "201" },
  { name: "checkIn", label: "Check-In", type: "date", required: true },
  { name: "checkOut", label: "Check-Out", type: "date", required: true },
  { name: "code", label: "Booking Code", type: "select", options: ["WALKIN", "VIP", "CORP", "OTA", "AGENT", "GROUP"].map((c) => ({ value: c, label: c })), defaultValue: "WALKIN" },
  { name: "rate", label: "Rate", placeholder: "₹4,500" },
  {
    name: "advanceAmount",
    label: "Advance Amount (₹)",
    type: "number",
    placeholder: "0",
    validate: (v, all) => {
      const advance = parseFloat(v || "0") || 0;
      const total = parseFloat(all.grandTotal || "0") || 0;
      if (total > 0 && advance > total) return "Advance cannot exceed reservation total";
      return null;
    },
  },
  { name: "grandTotal", label: "Reservation Total (₹)", type: "number", placeholder: "13500" },
  { name: "paymentMode", label: "Payment Mode", type: "select", options: paymentModeOptions, defaultValue: "Cash" },
];

export const licenseFormFields = [
  { name: "licenseKey", label: "License Key", required: true, placeholder: "SB-ENT-XXXX-XXXX" },
  { name: "hotelId", label: "Hotel ID", required: true, placeholder: "HTL-001" },
];

export const mpinFormFields = [
  { name: "currentMpin", label: "Current MPIN", required: true, maxLength: 4, inputMode: "numeric", validate: (v) => (!/^\d{4}$/.test(v) ? "Enter 4-digit MPIN" : null) },
  { name: "newMpin", label: "New MPIN", required: true, maxLength: 4, inputMode: "numeric", validate: (v) => (!/^\d{4}$/.test(v) ? "Enter 4-digit MPIN" : null) },
  { name: "confirmMpin", label: "Confirm New MPIN", required: true, maxLength: 4, inputMode: "numeric",
    validate: (v, all) => (v !== all.newMpin ? "MPINs do not match" : null) },
];

export const systemFormFields = [
  { name: "systemName", label: "System Name", required: true },
  { name: "branchName", label: "Branch", required: true },
  { name: "computerName", label: "Computer Name", required: true, placeholder: "FO-MAIN-02" },
  { name: "ipAddress", label: "IP Address", placeholder: "192.168.1.105" },
  { name: "teamViewerId", label: "TeamViewer ID", placeholder: "123 456 789" },
];
