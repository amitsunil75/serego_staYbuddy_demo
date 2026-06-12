import { Badge } from "@/components/ui/primitives";

export const reservationStatusLabels = {
  Confirmed: "Confirmed",
  "Checked-In": "Checked In",
  "Checked-Out": "Checked Out",
  Pending: "Pending",
  Cancelled: "Cancelled",
  Blocked: "Blocked",
};

const maps = {
  default: {
    Online: "bg-[#05CD99]/15 text-[#05CD99]",
    Offline: "bg-[#EE5D50]/15 text-[#EE5D50]",
    Active: "bg-[#05CD99]/15 text-[#05CD99]",
    Inactive: "bg-[#A3AED0]/20 text-[#707EAE]",
    Success: "bg-[#05CD99]/15 text-[#05CD99]",
    Failed: "bg-[#EE5D50]/15 text-[#EE5D50]",
    Healthy: "bg-[#4318FF]/15 text-[#4318FF]",
    Confirmed: "bg-[#4318FF]/15 text-[#4318FF]",
    "Checked-In": "bg-[#05CD99]/15 text-[#05CD99]",
    "Checked-Out": "bg-[#A3AED0]/20 text-[#707EAE]",
    Pending: "bg-[#FFCE20]/20 text-[#2B3674]",
    Open: "bg-[#4318FF]/15 text-[#4318FF]",
    Dirty: "bg-[#FFCE20]/20 text-[#2B3674]",
    Clean: "bg-[#05CD99]/15 text-[#05CD99]",
    Occupied: "bg-[#4318FF] text-white",
    OOO: "bg-[#EE5D50] text-white",
  },
  subscription: {
    Active: "bg-[#05CD99]/15 text-[#05CD99]",
    Trial: "bg-[#FFCE20]/20 text-[#2B3674]",
    Expired: "bg-[#EE5D50]/15 text-[#EE5D50]",
  },
};

export function StatusBadge({ status, type = "default" }) {
  const map = maps[type] || maps.default;
  return <Badge className={map[status] || "bg-[#EFF4FB] text-[#707EAE]"}>{status}</Badge>;
}

export function StatusPill({ status, map }) {
  return <Badge className={map[status] || "bg-[#EFF4FB] text-[#707EAE]"}>{status}</Badge>;
}
