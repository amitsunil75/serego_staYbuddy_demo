"use client";

import { useState } from "react";
import { LogIn, LogOut, Plus, Zap } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { QuickReservationDialog } from "@/components/admin/checkin-checkout/quick-reservation-dialog";
import { ReservationWizardDialog } from "@/components/admin/checkin-checkout/reservation-wizard-dialog";
import { StatusBadge, StatusPill } from "@/components/admin/StatusBadge";
import { Button, Card, CardContent, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/primitives";
import { useToastStore } from "@/store/toast-store";
import {
  pmsArrivalList, pmsDepartureList, pmsFrontDeskReservations, pmsInHouseList, pmsRoomRackFull,
} from "@/lib/pms-mock-data";

const hkColors = {
  Clean: "bg-[#05CD99] text-white", Dirty: "bg-[#FFCE20] text-[#2B3674]",
  Occupied: "bg-[#4318FF] text-white", OOO: "bg-[#EE5D50] text-white",
};

function GuestList({ title, items, actionLabel, onAction }) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="border-b px-5 py-4"><h3 className="font-semibold text-[#2B3674]">{title}</h3></div>
        <div className="divide-y">
          {items.slice(0, 6).map((g) => (
            <div key={g.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-medium text-[#2B3674]">{g.guestName || g.guest}</p>
                <p className="text-sm text-[#707EAE]">Room {g.roomNo || g.room} · {g.reservationId || g.id}</p>
              </div>
              <div className="text-right">
                <StatusBadge status={g.status} />
                {actionLabel && (
                  <Button size="sm" className="mt-2" onClick={() => onAction?.(g)}>
                    {actionLabel}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function mapWizardToReservation(values) {
  const id = `RES-${Date.now().toString().slice(-6)}`;
  return {
    id,
    guest: values.name ? `${values.salutation || ""} ${values.name}`.trim() : values.guest || "Guest",
    room: values.roomNo || values.room || "—",
    checkIn: values.checkIn,
    checkOut: values.checkOut,
    code: values.bookingSource === "walkin" ? "WALKIN" : (values.reservationType || "PAY").toUpperCase(),
    rate: values.grandTotal ? `₹${values.grandTotal}` : "—",
    status: "Confirmed",
  };
}

export function CheckInCheckoutPage() {
  const toast = useToastStore((s) => s.show);
  const [tab, setTab] = useState("arrivals");
  const [reservationOpen, setReservationOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [reservations, setReservations] = useState(pmsFrontDeskReservations);

  const tabs = [
    { id: "arrivals", label: "Arrivals", data: pmsArrivalList, action: "Check In" },
    { id: "inhouse", label: "In-House", data: pmsInHouseList },
    { id: "departures", label: "Departures", data: pmsDepartureList, action: "Check Out" },
  ];
  const active = tabs.find((t) => t.id === tab);

  function handleGuestAction(guest) {
    const name = guest.guestName || guest.guest;
    if (tab === "arrivals") toast(`${name} checked in successfully`);
    else if (tab === "departures") toast(`${name} checked out successfully`);
  }

  function handleWizardSubmit(values) {
    setReservations((prev) => [mapWizardToReservation(values), ...prev]);
    toast("Reservation created successfully");
  }

  return (
    <>
      <AdminHeader
        title="Check-In / Check-Out"
        description="Guest arrival, in-house, and departure workflows"
        action={
          <div className="flex gap-2">
            <Button size="sm" onClick={() => setReservationOpen(true)}>
              <Plus className="mr-2 size-4" />New Reservation
            </Button>
            <Button size="sm" variant="outline" onClick={() => setQuickOpen(true)}>
              <Zap className="mr-2 size-4" />Quick Reservation
            </Button>
          </div>
        }
      />
      <div className="space-y-6 pb-8">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} className={`rounded-xl px-4 py-2 text-sm font-semibold ${tab === t.id ? "bg-[#4318FF] text-white" : "bg-white text-[#707EAE]"}`}>{t.label}</button>
          ))}
        </div>
        <GuestList title={active?.label || ""} items={active?.data || []} actionLabel={active?.action} onAction={handleGuestAction} />

        <Card>
          <CardContent className="p-0">
            <div className="border-b px-5 py-4"><h3 className="font-semibold text-[#2B3674]">Room Rack</h3></div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Room</TableHead><TableHead>Type</TableHead><TableHead>Guest</TableHead><TableHead>HK</TableHead><TableHead>Status</TableHead><TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {pmsRoomRackFull.map((r) => (
                  <TableRow key={r.roomId}>
                    <TableCell className="font-medium">{r.number}</TableCell>
                    <TableCell>{r.type}</TableCell>
                    <TableCell>{r.guest || "—"}</TableCell>
                    <TableCell><StatusPill status={r.hkStatus} map={hkColors} /></TableCell>
                    <TableCell><StatusBadge status={r.resStatus || "Vacant"} /></TableCell>
                    <TableCell>
                      {r.resStatus === "Confirmed" && (
                        <Button size="sm" onClick={() => toast(`Room ${r.number} — guest checked in`)}>
                          <LogIn className="mr-1 size-3" />Check In
                        </Button>
                      )}
                      {r.resStatus === "Checked-In" && (
                        <Button size="sm" variant="outline" onClick={() => toast(`Room ${r.number} — guest checked out`)}>
                          <LogOut className="mr-1 size-3" />Check Out
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="border-b px-5 py-4"><h3 className="font-semibold text-[#2B3674]">Due Reservations</h3></div>
            <Table>
              <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Guest</TableHead><TableHead>Room</TableHead><TableHead>Stay</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {reservations.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{r.id}</TableCell><TableCell>{r.guest}</TableCell><TableCell>{r.room}</TableCell>
                    <TableCell>{r.checkIn} → {r.checkOut}</TableCell><TableCell><StatusBadge status={r.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <ReservationWizardDialog open={reservationOpen} onOpenChange={setReservationOpen} availableRooms={pmsRoomRackFull} onSubmit={handleWizardSubmit} />
      <QuickReservationDialog open={quickOpen} onOpenChange={setQuickOpen} availableRooms={pmsRoomRackFull} onSubmit={handleWizardSubmit} />
    </>
  );
}

export function FrontDeskPage() {
  const toast = useToastStore((s) => s.show);
  const [walkInOpen, setWalkInOpen] = useState(false);
  const [rack, setRack] = useState(pmsRoomRackFull);

  function handleWalkIn(values) {
    const vacant = rack.find((r) => !r.guest);
    if (vacant) {
      setRack((prev) => prev.map((r) =>
        r.roomId === vacant.roomId
          ? { ...r, guest: values.name || values.guest, code: "WALKIN", resStatus: "Checked-In" }
          : r
      ));
      toast("Walk-in reservation created");
    }
  }

  return (
    <>
      <AdminHeader
        title="Front Desk"
        description="Room rack, walk-in reservations, and quick booking"
        action={
          <Button size="sm" onClick={() => setWalkInOpen(true)}>
            <Plus className="mr-2 size-4" />Walk-In Reservation
          </Button>
        }
      />
      <div className="grid gap-4 pb-8 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Vacant", value: rack.filter((r) => !r.guest).length },
          { label: "Occupied", value: rack.filter((r) => r.guest).length },
          { label: "Arrivals", value: pmsArrivalList.length },
          { label: "Departures", value: pmsDepartureList.length },
        ].map((s) => (
          <Card key={s.label} className="p-5"><p className="text-2xl font-bold text-[#2B3674]">{s.value}</p><p className="text-sm text-[#707EAE]">{s.label}</p></Card>
        ))}
      </div>
      <Card className="mt-4">
        <CardContent className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>Room</TableHead><TableHead>Type</TableHead><TableHead>Guest</TableHead><TableHead>HK Status</TableHead><TableHead>Code</TableHead></TableRow></TableHeader>
            <TableBody>
              {rack.map((r) => (
                <TableRow key={r.roomId}>
                  <TableCell className="font-bold">{r.number}</TableCell><TableCell>{r.type}</TableCell>
                  <TableCell>{r.guest || <span className="text-[#A3AED0]">Vacant</span>}</TableCell>
                  <TableCell><StatusPill status={r.hkStatus} map={hkColors} /></TableCell>
                  <TableCell>{r.code || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <QuickReservationDialog open={walkInOpen} onOpenChange={setWalkInOpen} availableRooms={pmsRoomRackFull} onSubmit={handleWalkIn} />
    </>
  );
}

export function ReservationsPage() {
  const toast = useToastStore((s) => s.show);
  const [filter, setFilter] = useState("All");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [data, setData] = useState(pmsFrontDeskReservations);
  const types = ["All", "WALKIN", "VIP", "CORP", "OTA", "AGENT", "GROUP", "COMP"];
  const filtered = filter === "All" ? data : data.filter((r) => r.code === filter);

  return (
    <>
      <AdminHeader
        title="Reservations"
        description="Manage reservations by type — PAY, VIP, CORP, OTA, AGENT, GROUP, COMP"
        action={
          <Button size="sm" onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 size-4" />New Reservation
          </Button>
        }
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {types.map((t) => (
          <button key={t} type="button" onClick={() => setFilter(t)} className={`rounded-full px-3 py-1 text-xs font-semibold ${filter === t ? "bg-[#4318FF] text-white" : "bg-white text-[#707EAE]"}`}>{t}</button>
        ))}
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Guest</TableHead><TableHead>Room</TableHead><TableHead>Stay</TableHead><TableHead>Code</TableHead><TableHead>Rate</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.id}</TableCell><TableCell>{r.guest}</TableCell><TableCell>{r.room}</TableCell>
                  <TableCell>{r.checkIn} → {r.checkOut}</TableCell><TableCell>{r.code}</TableCell><TableCell>{r.rate}</TableCell>
                  <TableCell><StatusBadge status={r.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <ReservationWizardDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        availableRooms={pmsRoomRackFull}
        onSubmit={(values) => {
          setData((prev) => [mapWizardToReservation(values), ...prev]);
          toast("Reservation created successfully");
        }}
      />
    </>
  );
}
