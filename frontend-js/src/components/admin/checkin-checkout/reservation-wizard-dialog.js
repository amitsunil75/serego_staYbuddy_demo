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
  FDTextarea,
  MaterioFormRow,
} from "@/components/forms/front-desk-form-fields";
import {
  advancePaymentStatus,
  ARRIVAL_MODE_OPTIONS,
  BILL_TO_OPTIONS,
  calcReservationTotals,
  clampPositiveInt,
  countAvailableRoomsForPeriod,
  FOOD_PLAN_OPTIONS,
  formatInr,
  GENDER_OPTIONS,
  MARKETED_BY_OPTIONS,
  parseRoomIds,
  PURPOSE_OF_VISIT_OPTIONS,
  ROOM_TYPE_ROWS,
  syncTypeCountsFromSelection,
  validateReservationRoomsStep,
  validateAdvanceAmountStep,
  addDaysIso,
  defaultCheckOut,
  todayIso,
} from "@/lib/front-desk-form-constants";

function defaultReservationValues() {
  const checkIn = todayIso();
  return {
    reservationId: `203${Math.floor(Math.random() * 9) + 1}`,
    checkIn,
    checkOut: defaultCheckOut(checkIn, 1),
    noOfDays: "1",
    noOfRooms: "1",
    adults: "2",
    children: "0",
    paymentMode: "Cash",
    foodPlan: "CP",
    marketedBy: "direct",
    billTo: "guest",
    complimentary: "false",
    useAdvBookingId: "false",
    gender: "M",
    purposeOfVisit: "business",
    arrivalMode: "reserved",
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
    advanceAmount: "",
  };
}

export function ReservationWizardDialog({ open, onOpenChange, availableRooms, onSubmit }) {
  const initialValues = useMemo(() => defaultReservationValues(), [open]);

  const steps = [
    {
      id: 1,
      title: "Guest",
      description: "Guest & company — GRC pre-arrival",
      validate: (v) =>
        !v.name?.trim()
          ? "Guest name is required"
          : !v.phone?.trim()
            ? "Phone number is required"
            : null,
      render: ({ values, setField }) => (
        <>
          <MaterioFormRow cols={2}>
            <FDInput name="reservationId" label="Reservation ID" values={values} setField={setField} readOnly />
            <FDSelect name="marketedBy" label="Marketed by" values={values} setField={setField} options={MARKETED_BY_OPTIONS} />
          </MaterioFormRow>
          <MaterioFormRow cols={2}>
            <FDInput name="name" label="Guest Full Name" values={values} setField={setField} required />
            <FDSelect name="gender" label="Gender" values={values} setField={setField} options={GENDER_OPTIONS} />
          </MaterioFormRow>
          <MaterioFormRow cols={2}>
            <FDInput name="company" label="Company" values={values} setField={setField} />
            <FDInput name="contactPerson" label="Contact Person" values={values} setField={setField} />
          </MaterioFormRow>
          <MaterioFormRow cols={2}>
            <FDInput name="gstin" label="GSTIN" values={values} setField={setField} />
            <FDInput name="email" label="Email (optional)" type="email" values={values} setField={setField} helperText="Not required — used for confirmation if provided" />
          </MaterioFormRow>
          <FDTextarea name="address" label="Address" values={values} setField={setField} />
          <MaterioFormRow cols={2}>
            <FDPhoneWithFill values={values} setField={setField} />
            <FDSelect name="purposeOfVisit" label="Purpose of Visit" values={values} setField={setField} options={PURPOSE_OF_VISIT_OPTIONS} />
          </MaterioFormRow>
          <FDInput name="remarks" label="Remarks / Special Requests" values={values} setField={setField} />
        </>
      ),
    },
    {
      id: 2,
      title: "Stay",
      description: "Configure check-in / check-out",
      validate: (v) => {
        if (!v.checkIn) return "Check-in date required";
        if (!v.checkOut) return "Check-out date required";
        if (v.checkOut <= v.checkIn) return "Check-out must be after check-in";
        const maxAvail = countAvailableRoomsForPeriod(availableRooms, v.checkIn, v.checkOut);
        const rooms = clampPositiveInt(v.noOfRooms || "1", 1, Math.max(1, maxAvail));
        if (maxAvail === 0) return "No rooms available for the selected dates";
        if (rooms < 1) return "No of rooms must be at least 1";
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
                  const checkOut = addDaysIso(values.checkIn || todayIso(), nights);
                  setField("checkOut", checkOut);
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
                helperText={`${maxAvail} room(s) available for these dates (max ${maxRoomsCap})`}
              />
            </MaterioFormRow>
            <MaterioFormRow cols={2}>
              <FDInput name="adults" label="Adults" type="number" values={values} setField={setField} required />
              <FDInput name="children" label="Children" type="number" values={values} setField={setField} />
            </MaterioFormRow>
            <MaterioFormRow cols={2}>
              <FDInput name="eta" label="ETA (time)" type="time" values={values} setField={setField} />
              <FDSelect name="arrivalMode" label="Arrival Mode" values={values} setField={setField} options={ARRIVAL_MODE_OPTIONS} />
            </MaterioFormRow>
            <FDCheckbox name="earlyCheckIn" label="Early Check-In Requested" values={values} setField={setField} />
          </FDStepSection>
        );
      },
    },
    {
      id: 3,
      title: "Rooms",
      description: "Pick rooms, rates & extra beds",
      validate: (v) => validateReservationRoomsStep(v, availableRooms),
      render: ({ values, setField }) => (
        <>
          <FDStepSection title="Select Room(s)">
            <p className="mb-2 text-xs text-[rgb(46_38_61/0.55)]">
              Tick room(s) below — counts by type update automatically. Up to {values.noOfRooms || "1"} room(s) for{" "}
              {values.checkIn} → {values.checkOut}.
            </p>
            <FDRoomMultiPicker rooms={availableRooms} values={values} setField={setField} />
          </FDStepSection>
          <FDStepSection title="Reserve a Room — by Type">
            <FDRoomTypeGridReservation rooms={availableRooms} values={values} setField={setField} />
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
          <p className="text-xs text-[rgb(46_38_61/0.55)]">
            Room rates and extra bed charges were set on the Rooms step. ID proof, photo, and guest
            agreement are collected at check-in only.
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
            <div className="col-span-full rounded-md border border-[rgb(46_38_61/0.12)] bg-[#F4F5FA] p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[rgb(46_38_61/0.65)]">Reservation total</span>
                <span className="font-semibold">{formatInr(grandTotal)}</span>
              </div>
            </div>
            <FDPaymentMode values={values} setField={setField} />
            <MaterioFormRow cols={2}>
              <FDInput name="advanceAmount" label="Advance Amount (₹)" type="number" values={values} setField={setField} />
              <FDInput name="paymentReference" label="Payment Reference / UTR" values={values} setField={setField} />
            </MaterioFormRow>
            <MaterioFormRow cols={2}>
              <FDInput name="advReceiptNo" label="Adv. Rec No." values={values} setField={setField} />
              <FDInput name="agentReference" label="Agent / OTA Ref" values={values} setField={setField} />
            </MaterioFormRow>
            <div
              className={`col-span-full rounded-md border p-4 ${
                status.invalid
                  ? "border-red-300 bg-red-50"
                  : "border-[#4318FF]/20 bg-[#4318FF]/5"
              }`}
            >
              <p className="text-sm font-semibold text-[#2B3674]">Payment status</p>
              <p className={`mt-1 text-lg font-bold ${status.invalid ? "text-red-600" : "text-[#4318FF]"}`}>
                {status.label}
              </p>
              {status.invalid && (
                <p className="mt-1 text-xs text-red-600">
                  Advance amount cannot be larger than reservation total ({formatInr(grandTotal)})
                </p>
              )}
              {grandTotal > 0 && advance > 0 && !status.invalid && (
                <p className="mt-1 text-xs text-[rgb(46_38_61/0.55)]">
                  {formatInr(advance)} of {formatInr(grandTotal)} ({Math.round(status.ratio * 100)}%) · Mode:{" "}
                  {values.paymentMode || "—"}
                </p>
              )}
              {advance <= 0 && (
                <p className="mt-1 text-xs text-[rgb(46_38_61/0.55)]">Enter advance amount to calculate payment status</p>
              )}
            </div>
            <FDCheckbox name="useAdvBookingId" label="Adv Booking ID" values={values} setField={setField} />
            {values.useAdvBookingId === "true" && (
              <FDInput name="advBookingId" label="Booking ID" values={values} setField={setField} />
            )}
          </>
        );
      },
    },
    {
      id: 6,
      title: "Confirm",
      description: "Review & save reservation",
      render: ({ values }) => {
        const { grandTotal, nights, lines, extraBeds } = calcReservationTotals(values);
        const advance = parseFloat(values.advanceAmount || "0") || 0;
        const status = advancePaymentStatus(advance, grandTotal);
        const roomNos = values.roomNo || parseRoomIds(values.selectedRoomIds).join(", ");

        return (
          <FDStepSection title="Reservation Summary">
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[rgb(46_38_61/0.55)]">Guest</dt>
                <dd className="font-medium">{values.name}</dd>
              </div>
              <div>
                <dt className="text-[rgb(46_38_61/0.55)]">Phone</dt>
                <dd className="font-medium">{values.phone}</dd>
              </div>
              <div>
                <dt className="text-[rgb(46_38_61/0.55)]">Stay</dt>
                <dd className="font-medium">
                  {values.checkIn} → {values.checkOut} ({nights} night{nights !== 1 ? "s" : ""})
                </dd>
              </div>
              <div>
                <dt className="text-[rgb(46_38_61/0.55)]">Rooms</dt>
                <dd className="font-medium">{roomNos || "—"}</dd>
              </div>
              <div>
                <dt className="text-[rgb(46_38_61/0.55)]">Food plan</dt>
                <dd className="font-medium">{values.foodPlan} · Bill to {values.billTo}</dd>
              </div>
              <div>
                <dt className="text-[rgb(46_38_61/0.55)]">Advance</dt>
                <dd className="font-medium">
                  {formatInr(advance)} — {status.label} ({values.paymentMode})
                </dd>
              </div>
            </dl>
            <div className="mt-3 border-t border-[rgb(46_38_61/0.12)] pt-3 text-sm">
              {lines.map((line) => (
                <p key={line.label} className="text-[rgb(46_38_61/0.65)]">
                  {line.label} × {line.qty} @ {formatInr(line.rate)}/night
                </p>
              ))}
              {extraBeds > 0 && (
                <p className="text-[rgb(46_38_61/0.65)]">Extra beds: {extraBeds}</p>
              )}
              <p className="mt-2 font-semibold text-[#2B3674]">Total: {formatInr(grandTotal)}</p>
            </div>
            {values.email && (
              <p className="text-xs text-[rgb(46_38_61/0.55)]">
                Confirmation will be sent to {values.email} on save.
              </p>
            )}
          </FDStepSection>
        );
      },
    },
  ];

  return (
    <FrontDeskWizardDialog
      open={open}
      onOpenChange={onOpenChange}
      title="New Reservation"
      description="POST /reservations — ID proof & photo required at check-in only"
      steps={steps}
      initialValues={initialValues}
      submitLabel="Save Reservation"
      onSubmit={onSubmit}
    />
  );
}
