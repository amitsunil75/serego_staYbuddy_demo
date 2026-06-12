"use client";

import { AdminHeader } from "@/components/admin/AdminHeader";
import { ReservationCalendar } from "@/components/calendar/reservation-calendar";

export function CalendarPage() {
  return (
    <>
      <AdminHeader title="Reservation Calendar" description="Gantt-style room timeline with reservation type colors and status rings" />
      <div className="pb-8">
        <ReservationCalendar />
      </div>
    </>
  );
}
