"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, CalendarDays, ClipboardList, Building2, BedDouble, IndianRupee,
  LogIn, UsersRound, UserCircle, ConciergeBell, Sparkles, Receipt, CreditCard,
  UtensilsCrossed, Tablet, Briefcase, BarChart3, Bot, Users, Shield, Monitor,
  Smartphone, Settings, Lock, FileText, Bell, Database, User, LogOut, Menu, X,
} from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/store/auth-store";
import { ALL_SCREENS, NAV_GROUPS } from "@/lib/screen-access";
import { cn } from "@/lib/utils";

const ICONS = {
  dashboard: LayoutDashboard, calendar: CalendarDays, reservations: ClipboardList,
  "hotel-setup": Building2, rooms: BedDouble, rates: IndianRupee,
  "checkin-checkout": LogIn, groups: UsersRound, guests: UserCircle,
  frontdesk: ConciergeBell, housekeeping: Sparkles, billing: Receipt,
  payments: CreditCard, fnb: UtensilsCrossed, "guest-app": Tablet,
  staff: Briefcase, reports: BarChart3, "ai-features": Bot, users: Users,
  permissions: Shield, systems: Monitor, devices: Smartphone, settings: Settings,
  security: Lock, audit: FileText, notifications: Bell, backup: Database,
  profile: User, "dev-theme": LayoutDashboard,
};

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const hasScreen = useAuthStore((s) => s.hasScreen);
  const logout = useAuthStore((s) => s.logout);

  function handleLogout() {
    logout();
    router.replace("/login");
  }
  const [open, setOpen] = useState(false);

  const initials = user?.fullName?.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "SB";

  const sidebar = (
    <div className="flex h-full flex-col bg-white">
      <div className="border-b border-[#F4F7FE] px-5 py-5">
        <Link href="/admin" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="flex size-11 items-center justify-center rounded-xl horizon-gradient text-sm font-bold text-white">SB</div>
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-lg font-bold uppercase tracking-wide text-[#2B3674]">Staybuddy</p>
            <p className="text-xs text-[#A3AED0]">Hotel PMS — Demo</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {NAV_GROUPS.map((group) => {
          const items = ALL_SCREENS.filter((s) => group.screens.includes(s.id) && hasScreen(s.id));
          if (!items.length) return null;
          return (
            <div key={group.label} className="mb-4">
              <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#A3AED0]">{group.label}</p>
              {items.map((item) => {
                const Icon = ICONS[item.id] || LayoutDashboard;
                const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                      active ? "bg-[#F4F7FE] font-semibold text-[#4318FF]" : "text-[#707EAE] hover:bg-[#F4F7FE] hover:text-[#4318FF]"
                    )}
                  >
                    <Icon className="size-5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                    {active && <span className="ml-auto h-6 w-1 rounded-full bg-[#4318FF]" />}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-[#F4F7FE] p-4">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-[#F4F7FE] text-sm font-bold text-[#4318FF]">{initials}</div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#2B3674]">{user?.fullName}</p>
            <p className="truncate text-xs text-[#A3AED0]">{user?.designation || user?.role}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {hasScreen("profile") && (
            <Link href="/admin/profile" className="btn-outline flex-1 !py-2 text-center text-xs" onClick={() => setOpen(false)}>Profile</Link>
          )}
          <button type="button" onClick={handleLogout} className="btn-outline !px-3 !py-2"><LogOut className="size-4" /></button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button type="button" className="fixed left-4 top-4 z-40 rounded-xl bg-white p-2 shadow lg:hidden" onClick={() => setOpen(true)}>
        <Menu className="size-5 text-[#4318FF]" />
      </button>
      <aside className="hidden w-[290px] shrink-0 lg:block">{sidebar}</aside>
      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />
          <aside className="fixed inset-y-0 left-0 z-50 w-[290px] shadow-xl lg:hidden">
            <button type="button" className="absolute right-3 top-3 rounded-lg p-2" onClick={() => setOpen(false)}><X className="size-5" /></button>
            {sidebar}
          </aside>
        </>
      )}
    </>
  );
}
