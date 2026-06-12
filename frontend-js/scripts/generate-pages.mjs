import fs from "fs";
import path from "path";

const root = new URL("../src/app/admin", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
const pages = [
  ["calendar", "CalendarPage"],
  ["reservations", "ReservationsPage"],
  ["hotel-setup", "HotelSetupPage"],
  ["rooms", "RoomsPage"],
  ["rates", "RatesPage"],
  ["checkin-checkout", "CheckInCheckoutPage"],
  ["groups", "GroupsPage"],
  ["guests", "GuestsPage"],
  ["frontdesk", "FrontDeskPage"],
  ["housekeeping", "HousekeepingPage"],
  ["billing", "BillingPage"],
  ["payments", "PaymentsPage"],
  ["fnb", "FnbPage"],
  ["guest-app", "GuestAppPage"],
  ["staff", "StaffPage"],
  ["reports", "ReportsPage"],
  ["ai-features", "AiFeaturesPage"],
  ["users", "UsersPage"],
  ["permissions", "PermissionsPage"],
  ["systems", "SystemsPage"],
  ["devices", "DevicesPage"],
  ["settings", "SettingsPage"],
  ["security", "SecurityPage"],
  ["audit", "AuditPage"],
  ["notifications", "NotificationsPage"],
  ["backup", "BackupPage"],
  ["profile", "ProfilePage"],
  ["dev/theme", "DevThemePage"],
];

for (const [route, comp] of pages) {
  const dir = path.join(root, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "page.js"),
    `"use client";\n\nimport { ${comp} } from "@/content/pages";\n\nexport default function Page() {\n  return <${comp} />;\n}\n`
  );
}

fs.writeFileSync(
  path.join(root, "page.js"),
  `"use client";\n\nimport { DashboardPage } from "@/content/pages";\n\nexport default function Page() {\n  return <DashboardPage />;\n}\n`
);

console.log("Generated", pages.length + 1, "pages");
