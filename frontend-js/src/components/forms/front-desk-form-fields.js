"use client";

import { cn } from "@/lib/utils";
import { Button, Checkbox } from "@/components/ui/primitives";
import {
  MaterioFormField,
  MaterioFormRow,
  MaterioInput,
  MaterioSelectField,
  MaterioTextarea,
} from "@/components/forms/materio-form";
import {
  PAYMENT_MODES,
  ROOM_TYPE_ROWS,
  EXTRA_BED_RATE_PER_NIGHT,
  calcReservationTotals,
  countExtraBeds,
  formatInr,
  isRoomAvailableForPeriod,
  joinRoomIds,
  parseRoomIds,
  syncTypeCountsFromSelection,
} from "@/lib/front-desk-form-constants";
import { lookupGuestByPhone } from "@/lib/front-desk-guest-lookup";
import { Camera, FileText, QrCode, Search, Upload } from "lucide-react";
import { useToastStore } from "@/store/toast-store";

export function FDInput({
  name,
  label,
  values,
  setField,
  type = "text",
  required,
  helperText,
  readOnly,
  placeholder,
}) {
  const val = values[name] ?? "";
  return (
    <MaterioFormField label={label} required={required} helperText={helperText} htmlFor={name} filled={Boolean(String(val).trim())}>
      <MaterioInput
        id={name}
        type={type}
        value={val}
        onChange={(e) => setField(name, e.target.value)}
        readOnly={readOnly}
        placeholder={placeholder}
        className={readOnly ? "cursor-not-allowed bg-[#F4F5FA]/80" : undefined}
      />
    </MaterioFormField>
  );
}

export function FDTextarea({ name, label, values, setField, required }) {
  const val = values[name] ?? "";
  return (
    <MaterioFormField label={label} required={required} htmlFor={name} filled={Boolean(String(val).trim())}>
      <MaterioTextarea
        id={name}
        value={val}
        onChange={(e) => setField(name, e.target.value)}
        rows={3}
      />
    </MaterioFormField>
  );
}

export function FDSelect({ name, label, values, setField, options, required }) {
  return (
    <MaterioSelectField
      label={label}
      required={required}
      value={values[name] ?? ""}
      onValueChange={(v) => v != null && setField(name, v)}
      options={options}
    />
  );
}

export function FDCheckbox({ name, label, values, setField }) {
  const checked = values[name] === "true";
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#E0E5F2] bg-white px-4 py-3 transition hover:border-[#8C57FF]/30">
      <Checkbox
        checked={checked}
        onCheckedChange={(v) => setField(name, v ? "true" : "false")}
      />
      <span className="text-sm text-[rgb(46_38_61/0.85)]">{label}</span>
    </label>
  );
}

export function FDPaymentMode({ values, setField }) {
  return (
    <div className="col-span-full space-y-2">
      <p className="text-sm font-medium text-[rgb(46_38_61/0.85)]">Mode of Payment — Advance</p>
      <div className="flex flex-wrap gap-2">
        {PAYMENT_MODES.map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setField("paymentMode", mode)}
            className={cn(
              "rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors",
              values.paymentMode === mode
                ? "border-[#8C57FF] bg-[#8C57FF] text-white shadow-sm"
                : "border-[#E0E5F2] bg-white text-[#707EAE] hover:border-[#8C57FF]/40 hover:bg-[#F4F7FE]"
            )}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FDRoomPicker({ rooms, values, setField, label = "Select Room(s)" }) {
  const selected = values.selectedRoomId ?? "";

  return (
    <div className="col-span-full space-y-2">
      <p className="text-sm font-medium text-[rgb(46_38_61/0.85)]">{label}</p>
      <div className="max-h-40 overflow-y-auto rounded-md border border-[rgb(46_38_61/0.12)]">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-[#F4F5FA]">
            <tr>
              <th className="w-10 px-2 py-2" />
              <th className="px-2 py-2 text-left">Room No</th>
              <th className="px-2 py-2 text-left">Type</th>
              <th className="px-2 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr
                key={room.roomId}
                className={cn(
                  "cursor-pointer border-t border-[rgb(46_38_61/0.08)] hover:bg-[#8C57FF]/5",
                  selected === room.roomId && "bg-[#8C57FF]/10"
                )}
                onClick={() => {
                  setField("selectedRoomId", room.roomId);
                  setField("roomNo", room.number);
                }}
              >
                <td className="px-2 py-2 text-center">
                  <input
                    type="radio"
                    checked={selected === room.roomId}
                    onChange={() => {
                      setField("selectedRoomId", room.roomId);
                      setField("roomNo", room.number);
                    }}
                    className="accent-[#8C57FF]"
                  />
                </td>
                <td className="px-2 py-2 font-medium">{room.number}</td>
                <td className="px-2 py-2">{room.type}</td>
                <td className="px-2 py-2 text-[rgb(46_38_61/0.6)]">{room.hkStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FDRoomMultiPicker({ rooms, values, setField, label = "Select Room(s)" }) {
  const maxRooms = Math.max(1, parseInt(values.noOfRooms || "1", 10));
  const checkIn = values.checkIn ?? "";
  const checkOut = values.checkOut ?? "";
  const selectedIds = parseRoomIds(values.selectedRoomIds);

  function applySelection(nextIds) {
    setField("selectedRoomIds", joinRoomIds(nextIds));
    setField(
      "roomNo",
      nextIds
        .map((id) => rooms.find((r) => r.roomId === id)?.number)
        .filter(Boolean)
        .join(", ")
    );
    syncTypeCountsFromSelection(rooms, nextIds, setField);
  }

  function toggleRoom(room) {
    const available =
      checkIn && checkOut
        ? isRoomAvailableForPeriod(room, checkIn, checkOut)
        : room.hkStatus !== "OOO" && room.hkStatus !== "OOS";
    if (!available) return;

    const has = selectedIds.includes(room.roomId);
    if (has) {
      applySelection(selectedIds.filter((id) => id !== room.roomId));
      return;
    }
    if (selectedIds.length >= maxRooms) {
      useToastStore.getState().show(`Maximum ${maxRooms} room(s) allowed`, "error");
      return;
    }
    applySelection([...selectedIds, room.roomId]);
  }

  return (
    <div className="col-span-full space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-[rgb(46_38_61/0.85)]">{label}</p>
        <span className="text-xs text-[rgb(46_38_61/0.55)]">
          Selected {selectedIds.length} / {maxRooms}
        </span>
      </div>
      {!checkIn || !checkOut ? (
        <p className="text-xs text-amber-700">Set check-in and check-out dates on the Stay step first.</p>
      ) : null}
      <div className="max-h-36 overflow-y-auto rounded-md border border-[rgb(46_38_61/0.12)]">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-[#F4F5FA]">
            <tr>
              <th className="w-10 px-2 py-2" />
              <th className="px-2 py-2 text-left">Room No</th>
              <th className="px-2 py-2 text-left">Type</th>
              <th className="px-2 py-2 text-left">Rate / night</th>
              <th className="px-2 py-2 text-left">For period</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => {
              const available =
                checkIn && checkOut
                  ? isRoomAvailableForPeriod(room, checkIn, checkOut)
                  : room.hkStatus !== "OOO" && room.hkStatus !== "OOS";
              const checked = selectedIds.includes(room.roomId);
              return (
                <tr
                  key={room.roomId}
                  className={cn(
                    "border-t border-[rgb(46_38_61/0.08)]",
                    available ? "cursor-pointer hover:bg-[#8C57FF]/5" : "opacity-60",
                    checked && "bg-[#8C57FF]/10"
                  )}
                  onClick={() => toggleRoom(room)}
                >
                  <td className="px-2 py-2 text-center" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={checked}
                      disabled={!available}
                      onCheckedChange={() => toggleRoom(room)}
                    />
                  </td>
                  <td className="px-2 py-2 font-medium">{room.number}</td>
                  <td className="px-2 py-2">{room.type}</td>
                  <td className="px-2 py-2">{formatInr(room.rate)}</td>
                  <td className="px-2 py-2">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs font-medium",
                        available
                          ? "bg-[#4318FF]/10 text-[#4318FF]"
                          : "bg-[#EE5D50]/10 text-[#EE5D50]"
                      )}
                    >
                      {available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FDRoomTypeGridReservation({ values, setField }) {
  const maxRooms = Math.max(1, parseInt(values.noOfRooms || "1", 10));
  const maxExtraBeds = 2;
  const totalExtraBeds = countExtraBeds(values);
  const selectedCount = parseRoomIds(values.selectedRoomIds).length;

  function toggleExtraBed(key, checked) {
    const roomCount = Math.max(0, parseInt(values[`${key}Rooms`] || "0", 10));
    if (roomCount === 0) {
      useToastStore.getState().show("Select a room of this type first", "error");
      return;
    }
    if (checked && totalExtraBeds >= maxExtraBeds) {
      useToastStore.getState().show(`Maximum ${maxExtraBeds} extra beds allowed`, "error");
      return;
    }
    setField(`${key}ExtraBed`, checked ? "true" : "false");
    setField(`${key}ExtraBedQty`, checked ? "1" : "0");
  }

  return (
    <div className="col-span-full overflow-x-auto rounded-md border border-[rgb(46_38_61/0.12)]">
      <p className="border-b border-[rgb(46_38_61/0.08)] px-3 py-2 text-xs text-[#707EAE]">
        Room counts update automatically from your selection above. Tick extra bed per type (max {maxExtraBeds}).
      </p>
      <table className="w-full min-w-[480px] text-sm">
        <thead className="bg-[#F4F5FA]">
          <tr>
            <th className="px-3 py-2 text-left">Type</th>
            <th className="px-3 py-2 text-left">No of Rooms</th>
            <th className="px-3 py-2 text-left">Rate / night (₹)</th>
            <th className="px-3 py-2 text-left">Extra Bed</th>
          </tr>
        </thead>
        <tbody>
          {ROOM_TYPE_ROWS.map((row) => {
            const roomCount = Math.max(0, parseInt(values[`${row.key}Rooms`] || "0", 10));
            const extraEnabled = values[`${row.key}ExtraBed`] === "true" && roomCount > 0;
            return (
              <tr key={row.key} className="border-t border-[rgb(46_38_61/0.08)]">
                <td className="px-3 py-2 font-medium">{row.label}</td>
                <td className="px-3 py-2">
                  <span
                    className={cn(
                      "inline-flex min-w-8 items-center justify-center rounded-md px-2 py-1 text-sm font-semibold",
                      roomCount > 0 ? "bg-[#4318FF]/10 text-[#4318FF]" : "bg-[#EFF4FB] text-[#707EAE]"
                    )}
                  >
                    {roomCount}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <input
                    type="number"
                    min={0}
                    className="h-8 w-24 rounded-md border border-[rgb(46_38_61/0.22)] px-2 text-sm"
                    value={values[`${row.key}Rent`] ?? row.defaultRate}
                    onChange={(e) => setField(`${row.key}Rent`, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e") e.preventDefault();
                    }}
                  />
                </td>
                <td className="px-3 py-2">
                  <label
                    className={cn(
                      "flex items-center gap-2",
                      roomCount === 0 && "cursor-not-allowed opacity-40"
                    )}
                  >
                    <Checkbox
                      checked={extraEnabled}
                      disabled={roomCount === 0}
                      onCheckedChange={(v) => toggleExtraBed(row.key, v === true)}
                    />
                    <span className="text-xs text-[#707EAE]">
                      {extraEnabled ? "1 extra bed" : roomCount > 0 ? "Add extra bed" : "—"}
                    </span>
                  </label>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="border-t border-[rgb(46_38_61/0.08)] px-3 py-2 text-xs text-[rgb(46_38_61/0.55)]">
        Selected {selectedCount} / {maxRooms} room(s) · Extra beds: {totalExtraBeds} / {maxExtraBeds}
      </p>
    </div>
  );
}

export function FDReservationTotalsSummary({ values }) {
  const { nights, lines, extraBeds, extraBedTotal, grandTotal } = calcReservationTotals(values);

  if (lines.length === 0) return null;

  return (
    <div className="col-span-full rounded-md border border-[#4318FF]/15 bg-[#4318FF]/5 p-3">
      <p className="mb-2 text-sm font-semibold text-[#2B3674]">
        Estimated total ({nights} night{nights !== 1 ? "s" : ""})
      </p>
      <div className="space-y-1 text-sm">
        {lines.map((line) => (
          <div key={line.label} className="flex justify-between text-[rgb(46_38_61/0.75)]">
            <span>
              {line.label} × {line.qty} @ {formatInr(line.rate)}/night
            </span>
            <span>{formatInr(line.subtotal)}</span>
          </div>
        ))}
        {extraBeds > 0 && (
          <div className="flex justify-between text-[rgb(46_38_61/0.75)]">
            <span>
              Extra bed × {extraBeds} @ {formatInr(EXTRA_BED_RATE_PER_NIGHT)}/night
            </span>
            <span>{formatInr(extraBedTotal)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-[rgb(46_38_61/0.12)] pt-2 font-semibold text-[#2B3674]">
          <span>Grand total</span>
          <span>{formatInr(grandTotal)}</span>
        </div>
      </div>
      <input type="hidden" name="grandTotal" value={String(grandTotal)} readOnly />
    </div>
  );
}

export function FDRoomTypeGrid({ values, setField }) {
  const rows = [
    { key: "deluxe", label: "DELUXE" },
    { key: "soloDeluxe", label: "SOLO DELUXE" },
    { key: "suite", label: "SUITE" },
  ];

  return (
    <div className="col-span-full overflow-x-auto rounded-md border border-[rgb(46_38_61/0.12)]">
      <table className="w-full min-w-[480px] text-sm">
        <thead className="bg-[#F4F5FA]">
          <tr>
            <th className="px-3 py-2 text-left">Type</th>
            <th className="px-3 py-2 text-left">No of Rooms</th>
            <th className="px-3 py-2 text-left">Extra Bed</th>
            <th className="px-3 py-2 text-left">Rent (incl. GST) ₹</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-t border-[rgb(46_38_61/0.08)]">
              <td className="px-3 py-2 font-medium">{row.label}</td>
              <td className="px-3 py-2">
                <input
                  type="number"
                  min={0}
                  className="h-9 w-16 rounded-md border border-[rgb(46_38_61/0.22)] px-2"
                  value={values[`${row.key}Rooms`] ?? "0"}
                  onChange={(e) => setField(`${row.key}Rooms`, e.target.value)}
                />
              </td>
              <td className="px-3 py-2">
                <Checkbox
                  checked={values[`${row.key}ExtraBed`] === "true"}
                  onCheckedChange={(v) => setField(`${row.key}ExtraBed`, v ? "true" : "false")}
                />
              </td>
              <td className="px-3 py-2">
                <input
                  type="number"
                  className="h-9 w-24 rounded-md border border-[rgb(46_38_61/0.22)] px-2"
                  value={values[`${row.key}Rent`] ?? ""}
                  onChange={(e) => setField(`${row.key}Rent`, e.target.value)}
                  placeholder="6500"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FDFileUpload({ name, label, values, setField, accept = "image/*,.pdf", helperText }) {
  const uploaded = values[name];
  return (
    <MaterioFormField label={label} helperText={helperText} htmlFor={name}>
      <div className="flex flex-col gap-2 rounded-md border border-dashed border-[rgb(46_38_61/0.22)] bg-[#F4F5FA] p-3">
        <div className="flex items-center gap-2">
          <FileText className="size-4 text-[#8C57FF]" />
          <span className="text-sm text-[rgb(46_38_61/0.7)]">
            {uploaded ? `Uploaded: ${uploaded}` : "No file selected"}
          </span>
        </div>
        <label htmlFor={`${name}-file`} className="inline-block cursor-pointer">
          <input
            id={`${name}-file`}
            type="file"
            accept={accept}
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setField(name, file.name);
            }}
          />
          <span className="inline-flex h-9 items-center rounded-md border border-[rgb(46_38_61/0.22)] bg-white px-3 text-sm hover:bg-[#F4F5FA]">
            <Upload className="mr-2 size-4" />
            Browse / Scan
          </span>
        </label>
      </div>
    </MaterioFormField>
  );
}

export function FDPhotoUpload({ values, setField, name = "guestPhoto" }) {
  const uploaded = values?.[name];
  return (
    <div className="col-span-full flex flex-col gap-3 sm:flex-row">
      <div className="flex h-28 w-full items-center justify-center rounded-md border border-dashed border-[rgb(46_38_61/0.22)] bg-[#F4F5FA] sm:w-36">
        {uploaded ? (
          <span className="px-2 text-center text-xs text-[#56CA00]">✓ {uploaded}</span>
        ) : (
          <span className="text-xs text-[rgb(46_38_61/0.45)]">Guest Photo</span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="justify-start"
          onClick={() => {
            setField?.(name, "camera-capture.jpg");
            useToastStore.getState().show("Photo captured — demo", "success");
          }}
        >
          <Camera className="mr-2 size-4" />
          Get Photo
        </Button>
        <label htmlFor={`${name}-photo`} className="cursor-pointer">
          <input
            id={`${name}-photo`}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file && setField) {
                setField(name, file.name);
                useToastStore.getState().show("Guest photo uploaded", "success");
              }
            }}
          />
          <span className="inline-flex h-9 w-full items-center justify-start rounded-md border border-[rgb(46_38_61/0.22)] bg-white px-3 text-sm hover:bg-[#F4F5FA]">
            <Upload className="mr-2 size-4" />
            Browse
          </span>
        </label>
      </div>
    </div>
  );
}

export function FDAadhaarScanButton({ setField }) {
  return (
    <Button
      type="button"
      variant="outline"
      className="w-full justify-start border-[#8C57FF]/40 text-[#8C57FF]"
      onClick={() => {
        setField("idType", "AADHAAR");
        setField("idNumber", "XXXX-XXXX-4521");
        setField("identity", "XXXX-XXXX-4521");
        setField("idUploadFront", "aadhaar-qr-scan.pdf");
        setField("idVerified", "yes");
        useToastStore.getState().show("Aadhaar OKYC QR verified — offline scan (demo)", "success");
      }}
    >
      <QrCode className="mr-2 size-4" />
      Scan Aadhaar QR (OKYC)
    </Button>
  );
}

export function FDCFormSection({ values, setField }) {
  if (values.isForeign !== "true") {
    return (
      <p className="text-sm text-[rgb(46_38_61/0.55)]">
        Form C not required for Indian nationals. Check &quot;Foreign Guest&quot; on the Guest step if applicable.
      </p>
    );
  }

  return (
    <FDStepSection title="Form C — Foreign National Registration (FRRO)">
      <MaterioFormRow cols={2}>
        <FDInput name="passportNo" label="Passport Number" values={values} setField={setField} required />
        <FDInput name="passportIssuePlace" label="Place of Issue" values={values} setField={setField} />
      </MaterioFormRow>
      <MaterioFormRow cols={2}>
        <FDInput name="visaNo" label="Visa Number" values={values} setField={setField} required />
        <FDSelect name="visaType" label="Visa Type" values={values} setField={setField} options={[
          { value: "tourist", label: "Tourist Visa" },
          { value: "business", label: "Business Visa" },
          { value: "evisa", label: "e-Visa" },
          { value: "oci", label: "OCI / PIO" },
        ]} />
      </MaterioFormRow>
      <MaterioFormRow cols={2}>
        <FDInput name="visaExpiry" label="Visa Expiry" type="date" values={values} setField={setField} />
        <FDInput name="dateOfArrivalIndia" label="Date of Arrival in India" type="date" values={values} setField={setField} />
      </MaterioFormRow>
      <MaterioFormRow cols={2}>
        <FDInput name="portOfEntry" label="Port / Place of Entry" values={values} setField={setField} required placeholder="Mumbai Airport" />
        <FDInput name="nextDestination" label="Next Destination" values={values} setField={setField} />
      </MaterioFormRow>
      <FDFileUpload name="passportUpload" label="Passport Scan" values={values} setField={setField} helperText="Required for Form C submission within 24 hrs" />
    </FDStepSection>
  );
}

export function FDPhoneWithFill({ values, setField, onFill }) {
  function handleFill() {
    const profile = lookupGuestByPhone(values.phone ?? "");
    if (profile) {
      Object.entries(profile).forEach(([k, v]) => setField(k, v));
      useToastStore.getState().show("Returning guest profile loaded", "success");
    } else {
      useToastStore.getState().show("No guest found for this mobile — new profile", "error");
    }
    onFill?.();
  }

  return (
    <div className="flex items-end gap-2">
      <div className="min-w-0 flex-1">
        <FDInput name="phone" label="Phone No" values={values} setField={setField} type="tel" required />
      </div>
      <Button
        type="button"
        variant="outline"
        className="mb-0.5 h-14 shrink-0 rounded-lg border-[#E0E5F2] px-4"
        onClick={handleFill}
      >
        <Search className="mr-1 size-4" />
        Fill
      </Button>
    </div>
  );
}

export function FDStepSection({ title, children, className }) {
  return (
    <div className={cn("rounded-md border border-[#4318FF]/10 bg-[#EFF4FB]/50 p-3", className)}>
      <p className="mb-2 text-sm font-semibold text-[#2B3674]">{title}</p>
      <div className="grid gap-3">{children}</div>
    </div>
  );
}

export { MaterioFormRow };
