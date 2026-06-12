"use client";

import { useMemo, useState } from "react";
import {
  addDays,
  eachDayOfInterval,
  format,
  isToday,
  startOfWeek,
  isWithinInterval,
  parseISO,
  differenceInDays,
} from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Download,
  BedDouble,
  Users,
  TrendingUp,
  Crown,
} from "lucide-react";
import { Button, Badge, Card, CardContent, CardHeader, CardTitle, Select } from "@/components/ui/primitives";
import { reservationStatusLabels } from "@/components/admin/StatusBadge";
import { rooms, reservations } from "@/lib/mock-data";
import {
  getReservationTypeColor,
  getReservationTypeLabel,
  RESERVATION_BILLING_RULES,
  RESERVATION_TYPE_FILTER_OPTIONS,
  RESERVATION_TYPE_LABELS,
} from "@/lib/reservation-types";
import { cn } from "@/lib/utils";

const statusFilters = [
  "All",
  "Confirmed",
  "Checked-In",
  "Pending",
  "Blocked",
  "Checked-Out",
];

const roomTypeColors = {
  Standard: "border-l-[#A3AED0]",
  Deluxe: "border-l-[#04BEFE]",
  Suite: "border-l-[#4318FF]",
  Presidential: "border-l-[#FFB547]",
};

const statusRingColors = {
  Confirmed: "ring-[#4318FF]",
  "Checked-In": "ring-[#05CD99]",
  "Checked-Out": "ring-[#A3AED0]",
  Pending: "ring-[#FFCE20]",
  Cancelled: "ring-[#EE5D50]",
  Blocked: "ring-[#868CFF]",
};

function getReservationBarClasses(reservation) {
  return cn(
    getReservationTypeColor(reservation.reservationType),
    "ring-2 ring-inset",
    statusRingColors[reservation.status],
    reservation.status === "Checked-Out" && "opacity-55",
    reservation.status === "Cancelled" && "opacity-40",
    reservation.status === "Blocked" && "opacity-75 ring-dashed",
    reservation.reservationType === "AGENT" && "text-[#2B3674]"
  );
}

function isActiveInRange(reservation, rangeStart, rangeEnd) {
  const checkIn = parseISO(reservation.checkIn);
  const checkOut = parseISO(reservation.checkOut);
  return (
    isWithinInterval(rangeStart, { start: checkIn, end: addDays(checkOut, -1) }) ||
    isWithinInterval(rangeEnd, { start: checkIn, end: addDays(checkOut, -1) }) ||
    (checkIn <= rangeStart && checkOut >= rangeEnd)
  );
}

function reservationTooltipTitle(reservation) {
  const amountText =
    reservation.gstApplicable === false
      ? "No GST"
      : `₹${reservation.amount.toLocaleString()} (GST applicable)`;
  return [
    `${reservation.reservationType} — ${getReservationTypeLabel(reservation.reservationType)}`,
    reservation.guestName,
    `${format(parseISO(reservation.checkIn), "MMM d")} → ${format(parseISO(reservation.checkOut), "MMM d")}`,
    `${reservationStatusLabels[reservation.status]} · ${reservation.source}`,
    amountText,
  ].join(" | ");
}

export function ReservationCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 2));
  const [viewMode, setViewMode] = useState("two-weeks");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedReservation, setSelectedReservation] = useState(null);

  const days = useMemo(() => {
    const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
    const dayCount = viewMode === "week" ? 7 : 14;
    return eachDayOfInterval({
      start: weekStart,
      end: addDays(weekStart, dayCount - 1),
    });
  }, [currentDate, viewMode]);

  const filteredReservations = useMemo(() => {
    return reservations.filter((r) => {
      const statusMatch = statusFilter === "All" || r.status === statusFilter;
      const typeMatch = typeFilter === "All" || r.reservationType === typeFilter;
      return statusMatch && typeMatch;
    });
  }, [statusFilter, typeFilter]);

  const stats = useMemo(() => {
    const rangeStart = days[0];
    const rangeEnd = days[days.length - 1];
    const activeInRange = filteredReservations.filter((r) =>
      isActiveInRange(r, rangeStart, rangeEnd)
    );
    const occupiedRooms = new Set(activeInRange.map((r) => r.roomId)).size;
    const occupancyRate = Math.round((occupiedRooms / rooms.length) * 100);
    const vipCount = activeInRange.filter((r) => r.reservationType === "VIP").length;
    const compCount = activeInRange.filter(
      (r) => r.reservationType === "COMP" || r.reservationType === "FAM"
    ).length;

    const byType = RESERVATION_TYPE_FILTER_OPTIONS.filter((t) => t !== "All").reduce(
      (acc, code) => {
        acc[code] = activeInRange.filter((r) => r.reservationType === code).length;
        return acc;
      },
      {}
    );

    return {
      occupiedRooms,
      occupancyRate,
      totalReservations: activeInRange.length,
      vipCount,
      compCount,
      byType,
    };
  }, [days, filteredReservations]);

  const billingRule = selectedReservation
    ? RESERVATION_BILLING_RULES.find((r) => r.code === selectedReservation.reservationType)
    : null;

  function navigate(direction) {
    const offset = viewMode === "week" ? 7 : 14;
    setCurrentDate((d) => addDays(d, direction === "next" ? offset : -offset));
  }

  function getReservationSpan(reservation) {
    const rangeStart = days[0];
    const rangeEnd = days[days.length - 1];
    const checkIn = parseISO(reservation.checkIn);
    const checkOut = parseISO(reservation.checkOut);

    const visibleStart = checkIn < rangeStart ? rangeStart : checkIn;
    const visibleEnd = checkOut > addDays(rangeEnd, 1) ? addDays(rangeEnd, 1) : checkOut;

    const startCol = differenceInDays(visibleStart, rangeStart);
    const span = differenceInDays(visibleEnd, visibleStart);

    if (startCol >= days.length || span <= 0) return null;

    return {
      startCol: Math.max(0, startCol),
      span: Math.min(span, days.length - Math.max(0, startCol)),
    };
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex h-[100px] items-center gap-4 p-5">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#F4F7FE]">
              <BedDouble className="size-7 text-[#05CD99]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#A3AED0]">Occupied Rooms</p>
              <p className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#2B3674]">
                {stats.occupiedRooms}
                <span className="text-sm font-normal text-[#707EAE]"> / {rooms.length}</span>
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex h-[100px] items-center gap-4 p-5">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#F4F7FE]">
              <TrendingUp className="size-7 text-[#4318FF]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#A3AED0]">Occupancy Rate</p>
              <p className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#2B3674]">
                {stats.occupancyRate}%
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex h-[100px] items-center gap-4 p-5">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#F4F7FE]">
              <Users className="size-7 text-[#04BEFE]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#A3AED0]">In Range</p>
              <p className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#2B3674]">
                {stats.totalReservations}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex h-[100px] items-center gap-4 p-5">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#F4F7FE]">
              <Crown className="size-7 text-[#4318FF]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#A3AED0]">VIP · Comp/FAM</p>
              <p className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#2B3674]">
                {stats.vipCount}
                <span className="text-sm font-normal text-[#707EAE]"> · {stats.compCount}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        {RESERVATION_TYPE_FILTER_OPTIONS.filter((t) => t !== "All").map((code) => {
          const count = stats.byType[code];
          if (count === 0 && typeFilter !== code) return null;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setTypeFilter(typeFilter === code ? "All" : code)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-1 text-xs font-medium transition-colors",
                typeFilter === code
                  ? "bg-[#4318FF] text-white"
                  : "bg-[#F4F7FE] text-[#707EAE] hover:bg-[#EFF4FB]"
              )}
            >
              <span className={cn("size-2.5 rounded-sm", getReservationTypeColor(code))} />
              {code}
              <span className="opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => navigate("prev")}>
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => navigate("next")}>
            <ChevronRight className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentDate(new Date(2026, 5, 2))}
          >
            Today
          </Button>
          <h2 className="ml-2 font-[family-name:var(--font-poppins)] text-lg font-bold text-[#2B3674]">
            {format(days[0], "MMM d")} – {format(days[days.length - 1], "MMM d, yyyy")}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={viewMode}
            onChange={setViewMode}
            className="w-32"
            options={[
              { value: "week", label: "1 Week" },
              { value: "two-weeks", label: "2 Weeks" },
            ]}
          />

          <div className="flex items-center gap-1">
            <Filter className="size-4 text-[#707EAE]" />
            <Select
              value={typeFilter}
              onChange={setTypeFilter}
              className="w-40"
              options={RESERVATION_TYPE_FILTER_OPTIONS.map((t) => ({
                value: t,
                label: t === "All" ? "All Types" : `${t} — ${RESERVATION_TYPE_LABELS[t]}`,
              }))}
            />
          </div>

          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            className="w-36"
            options={statusFilters.map((s) => ({ value: s, label: s }))}
          />

          <Button variant="outline" size="sm">
            <Download className="mr-2 size-4" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="mr-2 size-4" />
            New Reservation
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#A3AED0]">
          Reservation type (bar color)
        </p>
        <div className="flex flex-wrap gap-3">
          {RESERVATION_TYPE_FILTER_OPTIONS.filter((t) => t !== "All").map((code) => (
            <div key={code} className="flex items-center gap-1.5 text-xs">
              <div className={cn("size-3 rounded-sm", getReservationTypeColor(code))} />
              <span className="text-[#707EAE]">
                <span className="font-semibold text-[#2B3674]">{code}</span> —{" "}
                {RESERVATION_TYPE_LABELS[code]}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#A3AED0]">
          Ring color indicates status (Confirmed, Checked-In, Pending, etc.)
        </p>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full border-collapse">
            <thead>
              <tr>
                <th className="sticky left-0 z-20 w-[140px] border-b border-r bg-[#EFF4FB]/80 p-3 text-left backdrop-blur">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#707EAE]">
                    Room
                  </span>
                </th>
                {days.map((day) => (
                  <th
                    key={day.toISOString()}
                    className={cn(
                      "min-w-[80px] border-b p-2 text-center font-normal",
                      isToday(day) && "bg-[#4318FF]/5"
                    )}
                  >
                    <div className="text-xs font-medium text-[#707EAE]">
                      {format(day, "EEE")}
                    </div>
                    <div
                      className={cn(
                        "mx-auto mt-0.5 flex size-8 items-center justify-center rounded-full text-sm font-semibold",
                        isToday(day) && "bg-[#4318FF] text-white"
                      )}
                    >
                      {format(day, "d")}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => {
                const roomReservations = filteredReservations.filter(
                  (r) => r.roomId === room.id
                );

                return (
                  <tr key={room.id}>
                    <td
                      className={cn(
                        "sticky left-0 z-10 border-b border-r bg-white p-3",
                        roomTypeColors[room.type],
                        "border-l-4"
                      )}
                    >
                      <span className="font-semibold">{room.number}</span>
                      <br />
                      <span className="text-xs text-[#707EAE]">
                        {room.type} · ₹{room.rate.toLocaleString()}
                      </span>
                    </td>
                    <td colSpan={days.length} className="relative border-b p-0">
                      <div
                        className="grid min-h-[56px]"
                        style={{ gridTemplateColumns: `repeat(${days.length}, 1fr)` }}
                      >
                        {days.map((day, dayIdx) => (
                          <div
                            key={dayIdx}
                            className={cn(
                              "border-r border-dashed border-[#4318FF]/10 last:border-r-0",
                              isToday(day) && "bg-[#4318FF]/[0.02]"
                            )}
                          />
                        ))}
                      </div>
                      <div
                        className="absolute inset-0 flex items-center px-0.5"
                        style={{
                          display: "grid",
                          gridTemplateColumns: `repeat(${days.length}, 1fr)`,
                        }}
                      >
                        {roomReservations.map((reservation) => {
                          const span = getReservationSpan(reservation);
                          if (!span) return null;

                          return (
                            <button
                              key={reservation.id}
                              type="button"
                              title={reservationTooltipTitle(reservation)}
                              className={cn(
                                "pointer-events-auto absolute mx-0.5 flex h-9 items-center gap-1 overflow-hidden rounded-md px-2 text-left text-xs font-medium text-white shadow-sm transition-all hover:shadow-md hover:brightness-110",
                                getReservationBarClasses(reservation)
                              )}
                              style={{
                                left: `calc(${(span.startCol / days.length) * 100}% + 2px)`,
                                width: `calc(${(span.span / days.length) * 100}% - 4px)`,
                              }}
                              onClick={() => setSelectedReservation(reservation)}
                            >
                              <span className="shrink-0 rounded bg-black/20 px-1 text-[10px] font-bold">
                                {reservation.reservationType}
                              </span>
                              <span className="truncate">{reservation.guestName}</span>
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedReservation && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CardTitle className="text-base">Reservation Details</CardTitle>
                <Badge className={getReservationTypeColor(selectedReservation.reservationType)}>
                  {selectedReservation.reservationType} —{" "}
                  {getReservationTypeLabel(selectedReservation.reservationType)}
                </Badge>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setSelectedReservation(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {billingRule && (
              <div className="mb-4 rounded-[8px] bg-[#F4F7FE] p-3 text-sm text-[#707EAE]">
                <span className="font-semibold text-[#2B3674]">Billing: </span>
                {billingRule.roomRate} · GST: {billingRule.gst} · {billingRule.handling}
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Detail label="Guest" value={selectedReservation.guestName} />
              <Detail
                label="Room"
                value={rooms.find((r) => r.id === selectedReservation.roomId)?.number ?? "—"}
              />
              <Detail
                label="Type"
                value={`${selectedReservation.reservationType} — ${getReservationTypeLabel(selectedReservation.reservationType)}`}
              />
              <Detail label="Status" value={selectedReservation.status} />
              <Detail
                label="Check-In"
                value={format(parseISO(selectedReservation.checkIn), "MMM d, yyyy")}
              />
              <Detail
                label="Check-Out"
                value={format(parseISO(selectedReservation.checkOut), "MMM d, yyyy")}
              />
              <Detail label="Source" value={selectedReservation.source} />
              <Detail
                label="GST"
                value={selectedReservation.gstApplicable === false ? "Not applicable" : "Applicable"}
              />
              <Detail
                label="Guests"
                value={`${selectedReservation.adults} adults, ${selectedReservation.children} children`}
              />
              <Detail
                label="Amount"
                value={
                  selectedReservation.amount === 0
                    ? "₹0 (Complimentary)"
                    : `₹${selectedReservation.amount.toLocaleString()}`
                }
              />
              {selectedReservation.mobile && (
                <Detail label="Mobile" value={selectedReservation.mobile} />
              )}
            </div>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline">
                Modify
              </Button>
              <Button size="sm" variant="outline">
                Check-In
              </Button>
              {selectedReservation.reservationType === "VIP" && (
                <Button size="sm" variant="outline">
                  VIP Checklist
                </Button>
              )}
              <Button size="sm" variant="destructive">
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-[#707EAE]">{label}</p>
      <p className="mt-0.5 text-sm font-medium">{value}</p>
    </div>
  );
}
