export const RESERVATION_BILLING_RULES = [
  { type: "Regular / Paying Guest", code: "PAY", roomRate: "Full rate as entered", gst: "Yes — 12% or 18%", handling: "Standard check-in" },
  { type: "VIP Guest", code: "VIP", roomRate: "Rate entered (may be discounted)", gst: "Yes", handling: "VIP list — priority service" },
  { type: "Family & Friends (Staff/Owner)", code: "FAM", roomRate: "May be zero or nominal", gst: "No (internal)", handling: "No GST — internal complimentary" },
  { type: "Complimentary (Full Comp)", code: "COMP", roomRate: "₹0 — no room rent", gst: "No", handling: "Reason mandatory — manager approval" },
  { type: "Government Official", code: "GOVT", roomRate: "Government approved rate", gst: "Yes — applicable rate", handling: "LPC/authority letter required" },
  { type: "Corporate / Company", code: "CORP", roomRate: "Corporate agreement rate", gst: "Yes — company GSTIN required", handling: "Company booking form filled" },
  { type: "Travel Agent", code: "AGENT", roomRate: "Agent contracted rate", gst: "Yes — commission tracked", handling: "Agent code linked" },
  { type: "OTA Booking", code: "OTA", roomRate: "OTA prepaid (reverse calc)", gst: "Yes — OTA collects or hotel", handling: "Channel manager imported" },
  { type: "Walk-In", code: "WALKIN", roomRate: "Negotiated and entered", gst: "Yes", handling: "ID mandatory immediately" },
  { type: "Group Booking", code: "GROUP", roomRate: "Negotiated group rate", gst: "Yes", handling: "Rooming list required" },
];

export const RESERVATION_TYPE_LABELS = {
  PAY: "Regular / Paying", VIP: "VIP Guest", FAM: "Family & Friends", COMP: "Complimentary",
  GOVT: "Government", CORP: "Corporate", AGENT: "Travel Agent", OTA: "OTA Booking",
  WALKIN: "Walk-In", GROUP: "Group Booking",
};

export const RESERVATION_TYPE_COLORS = {
  PAY: "bg-[#2B3674]", VIP: "bg-[#4318FF]", FAM: "bg-[#868CFF]", COMP: "bg-[#A3AED0]",
  GOVT: "bg-[#05CD99]", CORP: "bg-[#4318FF]/80", AGENT: "bg-[#FFCE20] text-[#2B3674]",
  OTA: "bg-[#EE5D50]", WALKIN: "bg-[#707EAE]", GROUP: "bg-[#2B3674]/80",
};

export const RESERVATION_TYPE_FILTER_OPTIONS = [
  "All", "PAY", "VIP", "FAM", "COMP", "GOVT", "CORP", "AGENT", "OTA", "WALKIN", "GROUP",
];

export function getReservationTypeColor(code) {
  return RESERVATION_TYPE_COLORS[code] ?? "bg-[#707EAE]";
}

export function getReservationTypeLabel(code) {
  return RESERVATION_TYPE_LABELS[code] ?? code;
}
