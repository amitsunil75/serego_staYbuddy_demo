"use client";

import {
  Activity, BedDouble, CalendarRange, CreditCard, Database, Mail, MapPin,
  Monitor, Phone, ShieldCheck, Smartphone, Users,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Card, CardContent } from "@/components/ui/primitives";
import { hotelInfo, subscription, dashboardStats, occupancyData } from "@/lib/mock-data";

function StatCard({ label, value, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="mb-3 inline-flex rounded-xl bg-[#4318FF]/10 p-2.5"><Icon className="size-5 text-[#4318FF]" /></div>
      <p className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#2B3674]">{value}</p>
      <p className="mt-1 text-sm text-[#707EAE]">{label}</p>
    </Card>
  );
}

export function DashboardPage() {
  return (
    <>
      <AdminHeader title="Dashboard" description="Overview of hotel operations and system health" />
      <div className="space-y-6 pb-8">
        <Card className="overflow-hidden border-0 p-0 text-white horizon-gradient">
          <CardContent className="flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-bold">{hotelInfo.name}</h2>
              <div className="mt-2 space-y-1 text-sm text-white/80">
                <p className="flex items-center gap-2"><MapPin className="size-3.5" />{hotelInfo.address}, {hotelInfo.city}</p>
                <p className="flex items-center gap-2"><Phone className="size-3.5" />{hotelInfo.phone}</p>
                <p className="flex items-center gap-2"><Mail className="size-3.5" />{hotelInfo.email}</p>
              </div>
              <span className="mt-3 inline-flex rounded-md bg-white/15 px-2.5 py-1 text-xs font-bold">GST: {hotelInfo.gstNumber}</span>
            </div>
            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-white/90"><CreditCard className="size-4" /><span className="text-sm font-semibold">Subscription</span></div>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2"><StatusBadge status={subscription.status} type="subscription" /><span className="text-sm font-bold">{subscription.plan}</span></div>
                <p className="text-xs text-white/70">{subscription.startDate} → {subscription.endDate}</p>
                <p className="text-sm font-semibold">{subscription.remainingDays} days remaining</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Registered Systems" value={dashboardStats.registeredSystems} icon={Monitor} />
          <StatCard label="Connected Devices" value={dashboardStats.connectedDevices} icon={Smartphone} />
          <StatCard label="Active Users" value={dashboardStats.activeUsers} icon={Users} />
          <StatCard label="System Health" value={dashboardStats.systemHealth} icon={ShieldCheck} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="p-6 lg:col-span-2">
            <div className="flex items-center gap-2"><CalendarRange className="size-5 text-[#4318FF]" /><h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold">Weekly Occupancy</h3></div>
            <div className="mt-6 flex h-40 items-end justify-between gap-2">
              {occupancyData.map((d) => (
                <div key={d.date} className="flex flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-t-lg bg-gradient-to-t from-[#4318FF] to-[#868CFF]" style={{ height: `${d.occupied}%` }} />
                  <span className="text-xs text-[#707EAE]">{d.date}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-2"><Database className="size-5 text-[#4318FF]" /><h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold">Backup</h3></div>
            <div className="mt-4 space-y-3 text-sm">
              <p><span className="text-[#A3AED0]">Last backup:</span> {dashboardStats.lastBackupTime}</p>
              <p><span className="text-[#A3AED0]">Status:</span> <StatusBadge status={dashboardStats.lastBackupStatus} /></p>
              <p><span className="text-[#A3AED0]">Last login:</span> {dashboardStats.lastLoginActivity}</p>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <div className="flex items-center gap-2"><Activity className="size-5 text-[#4318FF]" /><h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold">Quick Stats</h3></div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[#F4F7FE] p-4"><BedDouble className="mb-2 size-5 text-[#4318FF]" /><p className="text-2xl font-bold">78%</p><p className="text-sm text-[#707EAE]">Occupancy today</p></div>
            <div className="rounded-xl bg-[#F4F7FE] p-4"><CalendarRange className="mb-2 size-5 text-[#4318FF]" /><p className="text-2xl font-bold">12</p><p className="text-sm text-[#707EAE]">Active reservations</p></div>
            <div className="rounded-xl bg-[#F4F7FE] p-4"><Users className="mb-2 size-5 text-[#4318FF]" /><p className="text-2xl font-bold">5</p><p className="text-sm text-[#707EAE]">In-house guests</p></div>
          </div>
        </Card>
      </div>
    </>
  );
}
