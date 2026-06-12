export const ALL_SCREENS = [
  { id: "dashboard", label: "Dashboard", href: "/admin", group: "Overview" },
  { id: "calendar", label: "Reservation Calendar", href: "/admin/calendar", group: "Overview" },
  { id: "reservations", label: "Reservations", href: "/admin/reservations", group: "Overview" },
  { id: "hotel-setup", label: "Hotel Setup", href: "/admin/hotel-setup", group: "Hotel Setup" },
  { id: "rooms", label: "Rooms", href: "/admin/rooms", group: "Hotel Setup" },
  { id: "rates", label: "Rate Plans", href: "/admin/rates", group: "Hotel Setup" },
  { id: "checkin-checkout", label: "Check-In / Check-Out", href: "/admin/checkin-checkout", group: "Operations" },
  { id: "groups", label: "Group Bookings", href: "/admin/groups", group: "Operations" },
  { id: "guests", label: "Guests & Dietary", href: "/admin/guests", group: "Operations" },
  { id: "frontdesk", label: "Front Desk", href: "/admin/frontdesk", group: "Operations" },
  { id: "housekeeping", label: "Housekeeping", href: "/admin/housekeeping", group: "Operations" },
  { id: "billing", label: "Billing & Folio", href: "/admin/billing", group: "Finance & F&B" },
  { id: "payments", label: "Payments & GST", href: "/admin/payments", group: "Finance & F&B" },
  { id: "fnb", label: "Food Plans & F&B", href: "/admin/fnb", group: "Finance & F&B" },
  { id: "guest-app", label: "Guest App & IoT", href: "/admin/guest-app", group: "Guest Experience" },
  { id: "staff", label: "Staff & Payroll", href: "/admin/staff", group: "HR & Reports" },
  { id: "reports", label: "Reports", href: "/admin/reports", group: "HR & Reports" },
  { id: "ai-features", label: "AI Features", href: "/admin/ai-features", group: "HR & Reports" },
  { id: "users", label: "Admin Users", href: "/admin/users", group: "Administration" },
  { id: "permissions", label: "Permissions", href: "/admin/permissions", group: "Administration" },
  { id: "systems", label: "Systems", href: "/admin/systems", group: "Administration" },
  { id: "devices", label: "Android Devices", href: "/admin/devices", group: "Administration" },
  { id: "settings", label: "Settings", href: "/admin/settings", group: "Administration" },
  { id: "security", label: "Security", href: "/admin/security", group: "Administration" },
  { id: "audit", label: "Audit Logs", href: "/admin/audit", group: "Administration" },
  { id: "notifications", label: "Notifications", href: "/admin/notifications", group: "Administration" },
  { id: "backup", label: "Backup", href: "/admin/backup", group: "Administration" },
  { id: "dev-theme", label: "Design System", href: "/admin/dev/theme", group: "Developer" },
  { id: "profile", label: "Profile Settings", href: "/admin/profile", group: "Account" },
];

const ALL_SCREEN_IDS = ALL_SCREENS.map((s) => s.id);

export const DEFAULT_ROLE_SCREENS = {
  "Super Admin": ALL_SCREEN_IDS,
  Admin: ALL_SCREEN_IDS,
  Manager: [
    "dashboard", "calendar", "reservations", "hotel-setup", "rooms", "rates",
    "checkin-checkout", "groups", "guests", "frontdesk", "housekeeping",
    "billing", "payments", "fnb", "reports", "profile",
  ],
  "Front Office User": [
    "dashboard", "calendar", "reservations", "checkin-checkout", "frontdesk", "guests", "profile",
  ],
  Receptionist: [
    "dashboard", "calendar", "reservations", "checkin-checkout", "frontdesk", "profile",
  ],
  Accountant: ["dashboard", "billing", "payments", "fnb", "reports", "profile"],
  Auditor: ["dashboard", "reports", "audit", "profile"],
};

export const NAV_GROUPS = [
  { label: "Overview", screens: ["dashboard", "calendar", "reservations"] },
  { label: "Hotel Setup", screens: ["hotel-setup", "rooms", "rates"] },
  { label: "Operations", screens: ["checkin-checkout", "groups", "guests", "frontdesk", "housekeeping"] },
  { label: "Finance & F&B", screens: ["billing", "payments", "fnb"] },
  { label: "Guest Experience", screens: ["guest-app"] },
  { label: "HR & Reports", screens: ["staff", "reports", "ai-features"] },
  {
    label: "Administration",
    screens: ["users", "permissions", "systems", "devices", "settings", "security", "audit", "notifications", "backup"],
  },
  { label: "Developer", screens: ["dev-theme"] },
];

export function resolveUserScreens(role, allowedScreens) {
  if (allowedScreens?.length) return allowedScreens;
  return DEFAULT_ROLE_SCREENS[role] ?? ["dashboard", "profile"];
}

export function canAccessPath(pathname, screens) {
  if (screens.includes("dashboard") && pathname === "/admin") return true;
  const screen = ALL_SCREENS.find((s) => s.href !== "/admin" && pathname.startsWith(s.href));
  if (!screen) return true;
  return screens.includes(screen.id);
}

export function screenIdFromPath(pathname) {
  if (pathname === "/admin") return "dashboard";
  const match = ALL_SCREENS.filter((s) => s.href !== "/admin")
    .sort((a, b) => b.href.length - a.href.length)
    .find((s) => pathname.startsWith(s.href));
  return match?.id ?? null;
}
