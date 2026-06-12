"use client";

import { AppSidebar } from "@/components/admin/AppSidebar";
import { AdminAuthGuard } from "@/components/admin/AdminAuthGuard";
export default function AdminLayout({ children }) {
  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-[#F4F7FE]">
        <div className="mx-auto flex min-h-screen max-w-[1600px]">
          <AppSidebar />
          <main className="min-w-0 flex-1 px-4 py-6 pt-16 lg:px-8 lg:pt-6">{children}</main>
        </div>
      </div>
    </AdminAuthGuard>
  );
}
