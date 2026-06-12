import { pmsGuests } from "@/lib/pms-mock-data";

export function lookupGuestByPhone(phone) {
  const normalized = phone.replace(/\D/g, "").slice(-10);
  if (normalized.length < 10) return null;

  const guest = pmsGuests.find((g) => g.mobile.replace(/\D/g, "").includes(normalized));
  if (!guest) return null;

  return {
    name: guest.name,
    email: guest.email ?? "",
    phone: guest.mobile,
    identity: guest.aadhaar,
    idType: guest.aadhaar.toLowerCase().includes("passport") ? "PASSPORT" : "AADHAAR",
    idNumber: guest.aadhaar,
    address: "Mumbai, Maharashtra — on file",
    nationality: "INDIAN",
    isForeign: "false",
  };
}
