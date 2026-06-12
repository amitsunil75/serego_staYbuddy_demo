/** Shared options for front-desk reservation & check-in wizards */

export const MARKETED_BY_OPTIONS = [
  { value: "direct", label: "Direct / Walk-In" },
  { value: "mmt", label: "MakeMyTrip" },
  { value: "booking", label: "Booking.com" },
  { value: "agent", label: "Travel Agent" },
  { value: "corporate", label: "Corporate" },
  { value: "referral", label: "Referral" },
];

export const NATIONALITY_OPTIONS = [
  { value: "INDIAN", label: "INDIAN" },
  { value: "US", label: "United States" },
  { value: "UK", label: "United Kingdom" },
  { value: "UAE", label: "UAE" },
  { value: "OTHER", label: "Other Nationality" },
];

export const ID_TYPE_OPTIONS = [
  { value: "AADHAAR", label: "Aadhaar Card" },
  { value: "PASSPORT", label: "Passport" },
  { value: "DL", label: "Driving License" },
  { value: "VOTER", label: "Voter ID" },
  { value: "PAN", label: "PAN Card" },
  { value: "OTHER", label: "Other Govt. ID" },
];

export const GENDER_OPTIONS = [
  { value: "M", label: "Male" },
  { value: "F", label: "Female" },
  { value: "O", label: "Other / Prefer not to say" },
];

export const PURPOSE_OF_VISIT_OPTIONS = [
  { value: "business", label: "Business" },
  { value: "tourism", label: "Tourism / Leisure" },
  { value: "medical", label: "Medical" },
  { value: "transit", label: "Transit" },
  { value: "official", label: "Official / Government" },
  { value: "other", label: "Other" },
];

export const ARRIVAL_MODE_OPTIONS = [
  { value: "walkin", label: "Walk-In" },
  { value: "reserved", label: "Pre-Reserved" },
  { value: "group", label: "Group Block" },
  { value: "ota", label: "OTA Voucher" },
];

export const BILL_TO_OPTIONS = [
  { value: "guest", label: "Bill to Guest" },
  { value: "company", label: "Bill to Company" },
  { value: "split", label: "Split (Room + Extras)" },
];

export const VISA_TYPE_OPTIONS = [
  { value: "tourist", label: "Tourist Visa" },
  { value: "business", label: "Business Visa" },
  { value: "evisa", label: "e-Visa" },
  { value: "oci", label: "OCI / PIO" },
  { value: "other", label: "Other" },
];

export const FOOD_PLAN_OPTIONS = ["EP", "CP", "BB", "HB", "MAP", "AP", "FB", "AI"].map(
  (v) => ({ value: v, label: v })
);

export const PAYMENT_MODES = ["Cash", "Card", "Bank", "Credit"];

export const RESERVATION_TYPE_OPTIONS = [
  { value: "PAY", label: "PAY — Paying Guest" },
  { value: "VIP", label: "VIP" },
  { value: "CORP", label: "Corporate" },
  { value: "AGENT", label: "Agent / OTA" },
  { value: "COMP", label: "Complimentary" },
  { value: "WALKIN", label: "Walk-In" },
];

export const ROOM_TYPE_ROWS = [
  { key: "deluxe", label: "DELUXE", defaultRate: "6500" },
  { key: "soloDeluxe", label: "SOLO DELUXE", defaultRate: "5500" },
  { key: "suite", label: "SUITE", defaultRate: "12000" },
];

export const ROOM_TYPE_KEY_TO_RACK = {
  deluxe: "Deluxe",
  soloDeluxe: "Standard",
  suite: "Suite",
};

export function rackTypeToRoomTypeKey(rackType) {
  return Object.entries(ROOM_TYPE_KEY_TO_RACK).find(([, label]) => label === rackType)?.[0];
}

export function computeTypeCountsFromSelection(rooms, selectedIds) {
  const counts = {};
  for (const row of ROOM_TYPE_ROWS) counts[row.key] = 0;
  for (const id of selectedIds) {
    const room = rooms.find((r) => r.roomId === id);
    if (!room) continue;
    const key = rackTypeToRoomTypeKey(room.type);
    if (key) counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}

export function syncTypeCountsFromSelection(rooms, selectedIds, setField) {
  const counts = computeTypeCountsFromSelection(rooms, selectedIds);
  for (const row of ROOM_TYPE_ROWS) {
    const count = counts[row.key] ?? 0;
    setField(`${row.key}Rooms`, String(count));
    if (count === 0) {
      setField(`${row.key}ExtraBed`, "false");
      setField(`${row.key}ExtraBedQty`, "0");
    }
  }
}

export const EXTRA_BED_RATE_PER_NIGHT = 1500;

export function parseRoomIds(raw) {
  return (raw ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function joinRoomIds(ids) {
  return ids.join(",");
}

export function isRoomAvailableForPeriod(room, checkIn, checkOut) {
  if (room.hkStatus === "OOO" || room.hkStatus === "OOS") return false;
  if (!room.checkIn || !room.checkOut) return true;
  return !(room.checkIn < checkOut && room.checkOut > checkIn);
}

export function countAvailableRoomsForPeriod(rooms, checkIn, checkOut) {
  if (!checkIn || !checkOut) return rooms.length;
  return rooms.filter((r) => isRoomAvailableForPeriod(r, checkIn, checkOut)).length;
}

export function countAvailableByRackType(rooms, checkIn, checkOut) {
  const counts = {};
  for (const room of rooms) {
    if (checkIn && checkOut && !isRoomAvailableForPeriod(room, checkIn, checkOut)) continue;
    counts[room.type] = (counts[room.type] ?? 0) + 1;
  }
  return counts;
}

export function clampPositiveInt(raw, min, max) {
  const parsed = parseInt(raw.replace(/[^\d]/g, "") || "0", 10);
  if (Number.isNaN(parsed)) return min;
  return Math.max(min, Math.min(parsed, max));
}

export function validateReservationRoomsStep(values, rooms) {
  const maxRooms = Math.max(1, parseInt(values.noOfRooms || "1", 10));
  const selectedIds = parseRoomIds(values.selectedRoomIds);

  if (selectedIds.length === 0) return "Select room(s) from the list above";
  if (selectedIds.length !== maxRooms) {
    return `Select exactly ${maxRooms} room number(s) — currently ${selectedIds.length}`;
  }

  if (countExtraBeds(values) > 2) return "Maximum 2 extra beds allowed";

  const checkIn = (values.checkIn || "").slice(0, 10);
  const checkOut = (values.checkOut || "").slice(0, 10);
  if (!checkIn || !checkOut) return "Check-in and check-out dates required";

  for (const id of selectedIds) {
    const room = rooms.find((r) => r.roomId === id);
    if (!room) return "Invalid room selection";
    if (!isRoomAvailableForPeriod(room, checkIn, checkOut)) {
      return `Room ${room.number} is unavailable for the selected dates`;
    }
  }

  return null;
}

export function countRoomsByType(values) {
  return ROOM_TYPE_ROWS.reduce(
    (sum, row) => sum + Math.max(0, parseInt(values[`${row.key}Rooms`] || "0", 10)),
    0
  );
}

export function countExtraBeds(values) {
  return ROOM_TYPE_ROWS.reduce((sum, row) => {
    if (values[`${row.key}ExtraBed`] !== "true") return sum;
    const roomCount = Math.max(0, parseInt(values[`${row.key}Rooms`] || "0", 10));
    return roomCount > 0 ? sum + 1 : sum;
  }, 0);
}

export function calcReservationTotals(values) {
  const nights = Math.max(1, parseInt(values.noOfDays || "1", 10));
  let roomTotal = 0;
  const lines = [];

  for (const row of ROOM_TYPE_ROWS) {
    const qty = Math.max(0, parseInt(values[`${row.key}Rooms`] || "0", 10));
    const rate = Math.max(0, parseFloat(values[`${row.key}Rent`] || row.defaultRate));
    if (qty > 0) {
      const subtotal = qty * rate * nights;
      roomTotal += subtotal;
      lines.push({ label: row.label, qty, rate, subtotal });
    }
  }

  const extraBeds = countExtraBeds(values);
  const extraBedTotal = extraBeds * EXTRA_BED_RATE_PER_NIGHT * nights;
  const grandTotal = roomTotal + extraBedTotal;

  return { nights, lines, extraBeds, extraBedTotal, roomTotal, grandTotal };
}

export function advancePaymentStatus(advance, grandTotal) {
  if (grandTotal <= 0) return { label: "—", ratio: 0, invalid: false };
  if (advance > grandTotal) return { label: "Exceeds reservation total", ratio: advance / grandTotal, invalid: true };
  if (advance >= grandTotal) return { label: "Fully Paid", ratio: 1, invalid: false };
  if (advance >= grandTotal / 2) return { label: "Half or More Paid", ratio: advance / grandTotal, invalid: false };
  if (advance > 0) return { label: "Partial Advance", ratio: advance / grandTotal, invalid: false };
  return { label: "No Advance", ratio: 0, invalid: false };
}

export function validateAdvanceAmountStep(values) {
  const advance = parseFloat(values.advanceAmount || "0") || 0;
  if (advance <= 0) return null;
  const { grandTotal } = calcReservationTotals(values);
  if (grandTotal <= 0) return null;
  if (advance > grandTotal) {
    return "Advance amount cannot be larger than reservation total";
  }
  return null;
}

export function formatInr(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function addDaysIso(from, days) {
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export function nowTime() {
  return new Date().toTimeString().slice(0, 8);
}

export function defaultCheckOut(checkIn, nights = 1) {
  return addDaysIso(checkIn ?? todayIso(), nights);
}

export const BOOKING_SOURCE_OPTIONS = [
  { value: "walkin", label: "Walk In" },
  { value: "booking_engine", label: "Booking Engine" },
  { value: "ota", label: "OTA" },
  { value: "travel_agent", label: "Travel Agent" },
];

export const SALUTATION_OPTIONS = [
  { value: "Mr", label: "Mr." },
  { value: "Mrs", label: "Mrs." },
  { value: "Ms", label: "Ms." },
  { value: "Dr", label: "Dr." },
  { value: "M/s", label: "M/s" },
];

export const BUSINESS_SOURCE_OPTIONS = [
  { value: "direct", label: "Direct" },
  { value: "corporate", label: "Corporate" },
  { value: "government", label: "Government" },
  { value: "airline", label: "Airline Crew" },
  { value: "group", label: "Group / MICE" },
];

export const RES_CONFIRMATION_OPTIONS = [
  { value: "confirm", label: "Confirm" },
  { value: "tentative", label: "Tentative" },
  { value: "waitlist", label: "Waitlist" },
];

export const TRAVEL_AGENT_OPTIONS = [
  { value: "mmt", label: "MakeMyTrip" },
  { value: "booking", label: "Booking.com" },
  { value: "agoda", label: "Agoda" },
  { value: "tcs", label: "TCS Corporate Travel" },
  { value: "local", label: "Local Travel Agent" },
];

export const RATE_PLAN_OPTIONS = [
  { value: "rack", label: "Rack Rate" },
  { value: "corporate", label: "Corporate Rate" },
  { value: "ota", label: "OTA Net Rate" },
  { value: "weekend", label: "Weekend Special" },
  { value: "longstay", label: "Long Stay" },
];

export function calcQuickReservationTotals(rate, nights, gstPercent = 18) {
  const roomCharges = rate * nights;
  const tax = Math.round(roomCharges * (gstPercent / 100) * 100) / 100;
  const total = Math.round((roomCharges + tax) * 100) / 100;
  return { roomCharges, tax, total };
}

export function formatRs(amount) {
  return `Rs ${amount.toFixed(4)}`;
}
