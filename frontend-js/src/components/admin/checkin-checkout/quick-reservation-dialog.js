"use client";

import { useMemo } from "react";
import { FrontDeskWizardDialog } from "@/components/forms/front-desk-wizard-dialog";
import {
  FDCheckbox,
  FDInput,
  FDPaymentMode,
  FDPhoneWithFill,
  FDReservationTotalsSummary,
  FDRoomMultiPicker,
  FDRoomTypeGridReservation,
  FDSelect,
  FDStepSection,
  MaterioFormRow,
} from "@/components/forms/front-desk-form-fields";
import {
  advancePaymentStatus,
  addDaysIso,
  BILL_TO_OPTIONS,
  BOOKING_SOURCE_OPTIONS,
  BUSINESS_SOURCE_OPTIONS,
  calcReservationTotals,
  clampPositiveInt,
  countAvailableRoomsForPeriod,
  defaultCheckOut,
  FOOD_PLAN_OPTIONS,
  formatInr,
  parseRoomIds,
  RES_CONFIRMATION_OPTIONS,
  ROOM_TYPE_ROWS,
  SALUTATION_OPTIONS,
  syncTypeCountsFromSelection,
  todayIso,
  TRAVEL_AGENT_OPTIONS,
  validateReservationRoomsStep,
  validateAdvanceAmountStep,
} from "@/lib/front-desk-form-constants";
import { cn } from "@/lib/utils";

function defaultQuickReservationValues() {
  const checkIn = todayIso();
  return {
    bookingSource: "walkin",
    checkIn,
    checkOut: defaultCheckOut(checkIn, 1),
    noOfDays: "1",
    noOfRooms: "1",
    reservationType: "confirm",
    businessSource: "",
    travelAgent: "",
    salutation: "",
    name: "",
    phone: "",
    email: "",
    returningGuest: "false",
    adults: "1",
    children: "0",
    foodPlan: "CP",
    billTo: "guest",
    complimentary: "false",
    paymentMode: "Cash",
    advanceAmount: "",
    deluxeRooms: "0",
    soloDeluxeRooms: "0",
    suiteRooms: "0",
    deluxeExtraBed: "false",
    soloDeluxeExtraBed: "false",
    suiteExtraBed: "false",
    deluxeExtraBedQty: "0",
    soloDeluxeExtraBedQty: "0",
    suiteExtraBedQty: "0",
    deluxeRent: ROOM_TYPE_ROWS[0].defaultRate,
    soloDeluxeRent: ROOM_TYPE_ROWS[1].defaultRate,
    suiteRent: ROOM_TYPE_ROWS[2].defaultRate,
    selectedRoomIds: "",
  };
}

function BookingSourceTabs({ values, setField }) {
  return (
    <div className="flex flex-wrap gap-1 rounded-xl bg-[#EFF4FB] p-1.5">
      {BOOKING_SOURCE_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => setField("bookingSource", opt.value)}
          className={cn(
            "flex-1 rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
            values.bookingSource === opt.value
              ? "bg-[#4318FF] text-white shadow-sm"
              : "text-[#707EAE] hover:bg-white hover:text-[#4318FF]"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function QuickReservationDialog({ open, onOpenChange, availableRooms, onSubmit }) {
  const initialValues = useMemo(() => defaultQuickReservationValues(), [open]);

  const steps = [
    {
      id: 1,
      title: "Source & Stay",
      description: "Booking source, dates & occupancy",
      validate: (v) => {
        if (!v.checkIn) return "Check-in date is required";
        if (!v.checkOut) return "Check-out date is required";
        if (v.checkOut <= v.checkIn) return "Check-out must be after check-in";
        if (v.bookingSource === "travel_agent" && !v.travelAgent) {
          return "Select a travel agent";
        }
        const maxAvail = countAvailableRoomsForPeriod(availableRooms, v.checkIn, v.checkOut);
        if (maxAvail === 0) return "No rooms available for the selected dates";
        return null;
      },
      render: ({ values, setField }) => {
        const maxAvail = countAvailableRoomsForPeriod(
          availableRooms,
          values.checkIn || todayIso(),
          values.checkOut || defaultCheckOut(values.checkIn || todayIso(), 1)
        );
        const maxRoomsCap = Math.max(1, maxAvail);

        return (
          <>
            <FDStepSection title="Booking Source">
              <BookingSourceTabs values={values} setField={setField} />
            </FDStepSection>
            <FDStepSection title="Configure Stay">
              <MaterioFormRow cols={2}>
                <FDInput
                  name="checkIn"
                  label="Check In"
                  type="date"
                  values={values}
                  setField={(n, v) => {
                    setField(n, v);
                    const nights = clampPositiveInt(values.noOfDays || "1", 1, 365);
                    setField("checkOut", addDaysIso(v, nights));
                    const avail = countAvailableRoomsForPeriod(availableRooms, v, addDaysIso(v, nights));
                    const capped = clampPositiveInt(values.noOfRooms || "1", 1, Math.max(1, avail));
                    if (capped !== parseInt(values.noOfRooms || "1", 10)) {
                      setField("noOfRooms", String(capped));
                      setField("selectedRoomIds", "");
                      syncTypeCountsFromSelection(availableRooms, [], setField);
                    }
                  }}
                  required
                />
                <FDInput name="checkOut" label="Check-Out" type="date" values={values} setField={setField} required />
              </MaterioFormRow>
              <MaterioFormRow cols={2}>
                <FDInput
                  name="noOfDays"
                  label="No of Days"
                  type="number"
                  values={values}
                  setField={(n, v) => {
                    const nights = clampPositiveInt(v, 1, 365);
                    setField(n, String(nights));
                    setField("checkOut", addDaysIso(values.checkIn || todayIso(), nights));
                  }}
                />
                <FDInput
                  name="noOfRooms"
                  label="No of Rooms"
                  type="number"
                  values={values}
                  setField={(n, v) => {
                    const capped = clampPositiveInt(v, 1, maxRoomsCap);
                    setField(n, String(capped));
                    setField("selectedRoomIds", "");
                    syncTypeCountsFromSelection(availableRooms, [], setField);
                  }}
                  helperText={`${maxAvail} room(s) available (max ${maxRoomsCap})`}
                />
              </MaterioFormRow>
              <MaterioFormRow cols={2}>
                <FDInput name="adults" label="Adults" type="number" values={values} setField={setField} required />
                <FDInput name="children" label="Children" type="number" values={values} setField={setField} />
              </MaterioFormRow>
              <MaterioFormRow cols={2}>
                <FDSelect
                  name="reservationType"
                  label="Reservation Type"
                  values={values}
                  setField={setField}
                  options={RES_CONFIRMATION_OPTIONS}
                />
                <FDSelect
                  name="businessSource"
                  label="Business Source"
                  values={values}
                  setField={setField}
                  options={[{ value: "", label: "Select Business Source" }, ...BUSINESS_SOURCE_OPTIONS]}
                />
              </MaterioFormRow>
              {values.bookingSource === "travel_agent" && (
                <FDSelect
                  name="travelAgent"
                  label="Travel Agent"
                  values={values}
                  setField={setField}
                  options={[{ value: "", label: "Select" }, ...TRAVEL_AGENT_OPTIONS]}
                  required
                />
              )}
            </FDStepSection>
          </>
        );
      },
    },
    {
      id: 2,
      title: "Guest",
      description: "Guest contact details",
      validate: (v) => {
        if (!v.salutation) return "Salutation is required";
        if (!v.name?.trim()) return "Guest name is required";
        if (!v.phone?.trim()) return "Mobile number is required";
        return null;
      },
      render: ({ values, setField }) => (
        <FDStepSection title="Guest Information">
          <div className="mb-1 flex items-center justify-end">
            <FDCheckbox name="returningGuest" label="Returning Guest" values={values} setField={setField} />
          </div>
          <MaterioFormRow cols={2}>
            <FDSelect
              name="salutation"
              label="Salutation"
              values={values}
              setField={setField}
              options={[{ value: "", label: "Select" }, ...SALUTATION_OPTIONS]}
              required
            />
            <FDInput name="name" label="Guest Name" values={values} setField={setField} required />
          </MaterioFormRow>
          <MaterioFormRow cols={2}>
            <FDPhoneWithFill values={values} setField={setField} />
            <FDInput
              name="email"
              label="Email (optional)"
              type="email"
              values={values}
              setField={setField}
              helperText="Not required — used for confirmation if provided"
            />
          </MaterioFormRow>
        </FDStepSection>
      ),
    },
    {
      id: 3,
      title: "Rooms",
      description: "Pick rooms, rates & extra beds",
      validate: (v) => validateReservationRoomsStep(v, availableRooms),
      render: ({ values, setField }) => (
        <>
          <FDStepSection title="Select Room(s)">
            <p className="mb-2 text-xs text-[#707EAE]">
              Tick room(s) below — counts by type update automatically. Up to {values.noOfRooms || "1"} room(s) for{" "}
              {values.checkIn} → {values.checkOut}.
            </p>
            <FDRoomMultiPicker rooms={availableRooms} values={values} setField={setField} />
          </FDStepSection>
          <FDStepSection title="Reserve a Room — by Type">
            <FDRoomTypeGridReservation values={values} setField={setField} />
          </FDStepSection>
          <FDReservationTotalsSummary values={values} />
        </>
      ),
    },
    {
      id: 4,
      title: "Food Plan",
      description: "Meal plan, billing & complimentary",
      render: ({ values, setField }) => (
        <FDStepSection title="Food Plan & Billing">
          <MaterioFormRow cols={2}>
            <FDSelect name="foodPlan" label="Food Plan" values={values} setField={setField} options={FOOD_PLAN_OPTIONS} />
            <FDSelect name="billTo" label="Bill To" values={values} setField={setField} options={BILL_TO_OPTIONS} />
          </MaterioFormRow>
          <FDCheckbox name="complimentary" label="Complimentary stay" values={values} setField={setField} />
          <p className="text-xs text-[#707EAE]">
            Room rates and extra bed charges were set on the Rooms step. ID proof, photo, and guest agreement are
            collected at check-in only.
          </p>
        </FDStepSection>
      ),
    },
    {
      id: 5,
      title: "Advance",
      description: "Advance deposit at booking",
      validate: validateAdvanceAmountStep,
      render: ({ values, setField }) => {
        const { grandTotal } = calcReservationTotals(values);
        const advance = parseFloat(values.advanceAmount || "0") || 0;
        const status = advancePaymentStatus(advance, grandTotal);

        return (
          <>
            <div className="col-span-full rounded-md border border-[#4318FF]/10 bg-[#EFF4FB]/50 p-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#707EAE]">Reservation total</span>
                <span className="font-semibold">{formatInr(grandTotal)}</span>
              </div>
            </div>
            <FDPaymentMode values={values} setField={setField} />
            <MaterioFormRow cols={2}>
              <FDInput name="advanceAmount" label="Advance Amount (₹)" type="number" values={values} setField={setField} />
              <FDInput name="paymentReference" label="Payment Reference / UTR" values={values} setField={setField} />
            </MaterioFormRow>
            <div
              className={cn(
                "col-span-full rounded-md border p-3",
                status.invalid ? "border-red-300 bg-red-50" : "border-[#4318FF]/15 bg-[#4318FF]/5"
              )}
            >
              <p className="text-sm font-semibold text-[#2B3674]">Payment status</p>
              <p className={cn("mt-1 text-lg font-bold", status.invalid ? "text-red-600" : "text-[#4318FF]")}>
                {status.label}
              </p>
              {status.invalid && (
                <p className="mt-1 text-xs text-red-600">
                  Advance amount cannot be larger than reservation total ({formatInr(grandTotal)})
                </p>
              )}
              {grandTotal > 0 && advance > 0 && !status.invalid && (
                <p className="mt-1 text-xs text-[#707EAE]">
                  {formatInr(advance)} of {formatInr(grandTotal)} ({Math.round(status.ratio * 100)}%) · Mode:{" "}
                  {values.paymentMode || "—"}
                </p>
              )}
            </div>
          </>
        );
      },
    },
    {
      id: 6,
      title: "Confirm",
      description: "Review and confirm reservation",
      render: ({ values }) => {
        const { grandTotal, nights, lines, extraBeds } = calcReservationTotals(values);
        const advance = parseFloat(values.advanceAmount || "0") || 0;
        const status = advancePaymentStatus(advance, grandTotal);
        const roomNos = values.roomNo || parseRoomIds(values.selectedRoomIds).join(", ");

        return (
          <FDStepSection title="Quick Reservation Summary">
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[#707EAE]">Guest</dt>
                <dd className="font-medium">
                  {values.salutation}. {values.name}
                </dd>
              </div>
              <div>
                <dt className="text-[#707EAE]">Source</dt>
                <dd className="font-medium capitalize">{values.bookingSource?.replace("_", " ")}</dd>
              </div>
              <div>
                <dt className="text-[#707EAE]">Stay</dt>
                <dd className="font-medium">
                  {values.checkIn} → {values.checkOut} ({nights} night{nights !== 1 ? "s" : ""})
                </dd>
              </div>
              <div>
                <dt className="text-[#707EAE]">Rooms</dt>
                <dd className="font-medium">{roomNos || "—"}</dd>
              </div>
              <div>
                <dt className="text-[#707EAE]">Food plan</dt>
                <dd className="font-medium">
                  {values.foodPlan} · Bill to {values.billTo}
                </dd>
              </div>
              <div>
                <dt className="text-[#707EAE]">Advance</dt>
                <dd className="font-medium">
                  {formatInr(advance)} — {status.label} ({values.paymentMode})
                </dd>
              </div>
            </dl>
            <div className="mt-3 border-t border-[#4318FF]/10 pt-3 text-sm">
              {lines.map((line) => (
                <p key={line.label} className="text-[#707EAE]">
                  {line.label} × {line.qty} @ {formatInr(line.rate)}/night
                </p>
              ))}
              {extraBeds > 0 && <p className="text-[#707EAE]">Extra beds: {extraBeds}</p>}
              <p className="mt-2 font-semibold text-[#2B3674]">Total: {formatInr(grandTotal)}</p>
            </div>
          </FDStepSection>
        );
      },
    },
  ];

  return (
    <FrontDeskWizardDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Quick Reservation"
      description="POST /reservations/quick — same room flow as New Reservation"
      steps={steps}
      initialValues={initialValues}
      submitLabel="Confirm Reservation"
      onSubmit={onSubmit}
    />
  );
}
