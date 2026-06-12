export const permissionModules = {
  reservation: {
    label: "Reservation",
    permissions: [
      "Create Reservation",
      "Modify Reservation",
      "Cancel Reservation",
      "View Reservation",
    ],
  },
  checkIn: {
    label: "Check-In",
    permissions: [
      "Guest Check-In",
      "Edit Check-In",
      "View Check-In Reports",
    ],
  },
  checkOut: {
    label: "Check-Out",
    permissions: [
      "Guest Check-Out",
      "Billing",
      "Settlement",
      "Refund Processing",
    ],
  },
  onlineBookings: {
    label: "Online Bookings",
    permissions: [
      "View Online Bookings",
      "Accept Booking",
      "Modify Booking",
      "Cancel Booking",
    ],
  },
  calendar: {
    label: "Calendar",
    permissions: [
      "Room Availability Calendar",
      "Occupancy Calendar",
      "Event Calendar",
    ],
  },
  reports: {
    label: "Reports",
    permissions: [
      "Reservation Reports",
      "Check-In Reports",
      "Check-Out Reports",
      "Occupancy Reports",
      "Revenue Reports",
      "Collection Reports",
      "Audit Reports",
      "Guest History Reports",
    ],
  },
  frontOffice: {
    label: "Front Office Operations",
    permissions: [
      "Room Shift",
      "Room Change",
      "Extend Stay",
      "Housekeeping Status",
      "Room Blocking",
    ],
  },
  financial: {
    label: "Financial Permissions",
    permissions: [
      "Advance Receipt",
      "Refund Receipt",
      "Invoice Generation",
      "Expense Entry",
    ],
  },
};

export const roles = [
  "Super Admin",
  "Admin",
  "Manager",
  "Front Office User",
  "Receptionist",
  "Accountant",
  "Auditor",
];

export const defaultRolePermissions = {
  "Super Admin": Object.values(permissionModules).flatMap((m) => m.permissions),
  Admin: Object.values(permissionModules).flatMap((m) => m.permissions),
  Manager: [
    ...permissionModules.reservation.permissions,
    ...permissionModules.checkIn.permissions,
    ...permissionModules.checkOut.permissions,
    ...permissionModules.calendar.permissions,
    "Reservation Reports",
    "Occupancy Reports",
    "Revenue Reports",
    ...permissionModules.frontOffice.permissions,
  ],
  "Front Office User": [
    "Create Reservation",
    "Modify Reservation",
    "View Reservation",
    "Guest Check-In",
    "Guest Check-Out",
    "Billing",
    "Room Availability Calendar",
    "Occupancy Calendar",
  ],
  Receptionist: [
    "Create Reservation",
    "View Reservation",
    "Guest Check-In",
    "View Online Bookings",
    "Accept Booking",
    "Room Availability Calendar",
  ],
  Accountant: [
    "Billing",
    "Settlement",
    "Refund Processing",
    "Advance Receipt",
    "Refund Receipt",
    "Invoice Generation",
    "Expense Entry",
    "Revenue Reports",
    "Collection Reports",
  ],
  Auditor: [
    "View Reservation",
    "View Check-In Reports",
    "Audit Reports",
    "Guest History Reports",
    "Occupancy Reports",
  ],
};
