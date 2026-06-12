/** Demo data for Hotel PMS modules — India Edition v2.0 */

export const pmsHotels = [
  {
    id: "hotel-1",
    name: "Grand Staybuddy Hotel & Suites",
    city: "Mumbai",
    state: "Maharashtra",
    gstNumber: "27AABCU9603R1ZM",
    currency: "INR",
    timezone: "Asia/Kolkata",
    fiscalYear: "2025-26",
    restaurantEnabled: true,
    hotelType: "With Restaurant",
  },
];

export const pmsHotelConfigModes = [
  { feature: "F&B / POS Module", withRestaurant: "Enabled — full KOT, menu, tables", withoutRestaurant: "Disabled — hidden in UI" },
  { feature: "Food Plan (MAP/AP/AI)", withRestaurant: "Available", withoutRestaurant: "Only EP and CP" },
  { feature: "Room Service", withRestaurant: "Available via POS", withoutRestaurant: "Not applicable" },
  { feature: "Kitchen Meal Count", withRestaurant: "Auto-calculated daily", withoutRestaurant: "Not applicable" },
];

export const pmsRoomTypes = [
  { id: "rt-1", name: "Standard", baseRate: 4500, maxOccupancy: 2 },
  { id: "rt-2", name: "Deluxe", baseRate: 6500, maxOccupancy: 3 },
  { id: "rt-3", name: "Suite", baseRate: 12000, maxOccupancy: 4 },
  { id: "rt-4", name: "Presidential", baseRate: 35000, maxOccupancy: 6 },
];

export const pmsRoomsList = [
  { id: "rm-101", number: "101", type: "Standard", floor: 1, status: "Occupied" },
  { id: "rm-102", number: "102", type: "Standard", floor: 1, status: "Clean" },
  { id: "rm-103", number: "103", type: "Deluxe", floor: 1, status: "Dirty" },
  { id: "rm-201", number: "201", type: "Deluxe", floor: 2, status: "Occupied" },
  { id: "rm-202", number: "202", type: "Deluxe", floor: 2, status: "Clean" },
  { id: "rm-203", number: "203", type: "Suite", floor: 2, status: "Clean" },
  { id: "rm-301", number: "301", type: "Suite", floor: 3, status: "OOO" },
  { id: "rm-302", number: "302", type: "Suite", floor: 3, status: "Occupied" },
  { id: "rm-401", number: "401", type: "Presidential", floor: 4, status: "Clean" },
  { id: "rm-402", number: "402", type: "Presidential", floor: 4, status: "Clean" },
];

/** All rooms with current guest / reservation for front desk check-in/out */
export const pmsRoomRackFull = [
  { roomId: "rm-101", number: "101", type: "Standard", floor: 1, rate: 4500, hkStatus: "Occupied", guest: "Rajesh Kumar", reservationId: "RES-1001", resStatus: "Checked-In", checkIn: "2026-06-01", checkOut: "2026-06-04", mobile: "+91 98765 33333", code: "WALKIN" },
  { roomId: "rm-102", number: "102", type: "Standard", floor: 1, rate: 4500, hkStatus: "Clean" },
  { roomId: "rm-103", number: "103", type: "Deluxe", floor: 1, rate: 6500, hkStatus: "Occupied", guest: "Sarah Chen", reservationId: "RES-1002", resStatus: "Checked-In", checkIn: "2026-06-02", checkOut: "2026-06-05", mobile: "+91 98765 44444", code: "VIP" },
  { roomId: "rm-201", number: "201", type: "Deluxe", floor: 2, rate: 6500, hkStatus: "Clean", guest: "Arjun Nair", reservationId: "RES-1003", resStatus: "Confirmed", checkIn: "2026-06-03", checkOut: "2026-06-07", mobile: "+91 98765 55555", code: "CORP" },
  { roomId: "rm-202", number: "202", type: "Deluxe", floor: 2, rate: 6500, hkStatus: "Clean" },
  { roomId: "rm-203", number: "203", type: "Suite", floor: 2, rate: 12000, hkStatus: "Clean" },
  { roomId: "rm-301", number: "301", type: "Suite", floor: 3, rate: 12000, hkStatus: "OOO" },
  { roomId: "rm-302", number: "302", type: "Suite", floor: 3, rate: 12000, hkStatus: "Occupied", guest: "Jennifer Lee", reservationId: "RES-1009", resStatus: "Checked-In", checkIn: "2026-06-02", checkOut: "2026-06-08", mobile: "+91 98765 45454", code: "OTA" },
  { roomId: "rm-401", number: "401", type: "Presidential", floor: 4, rate: 35000, hkStatus: "Clean" },
  { roomId: "rm-402", number: "402", type: "Presidential", floor: 4, rate: 35000, hkStatus: "Clean" },
];

export const pmsFrontDeskReservations = [
  { id: "RES-1003", guest: "Arjun Nair", mobile: "+91 98765 55555", aadhaar: "XXXX-XXXX-3344", room: "201", roomId: "rm-201", checkIn: "2026-06-03", checkOut: "2026-06-07", status: "Confirmed", code: "CORP", rate: "₹4,500" },
  { id: "RES-1004", guest: "Lisa Anderson", mobile: "+91 98765 12121", aadhaar: "XXXX-XXXX-7788", room: "102", roomId: "rm-102", checkIn: "2026-06-04", checkOut: "2026-06-06", status: "Confirmed", code: "AGENT", rate: "₹5,800" },
  { id: "RES-1005", guest: "Emma Thompson", mobile: "+91 98765 34343", aadhaar: "Passport", room: "301", roomId: "rm-301", checkIn: "2026-06-04", checkOut: "2026-06-06", status: "Confirmed", code: "OTA", rate: "₹10,500" },
  { id: "RES-1002", guest: "Sarah Chen", mobile: "+91 98765 44444", aadhaar: "Passport", room: "103", roomId: "rm-103", checkIn: "2026-06-02", checkOut: "2026-06-05", status: "Checked-In", code: "VIP", rate: "₹8,500" },
  { id: "RES-1001", guest: "Rajesh Kumar", mobile: "+91 98765 33333", aadhaar: "XXXX-XXXX-9012", room: "101", roomId: "rm-101", checkIn: "2026-06-01", checkOut: "2026-06-04", status: "Checked-In", code: "WALKIN", rate: "₹4,800" },
];

export const pmsRatePlans = [
  { id: "rp-1", code: "EP", name: "European Plan", mealPlan: "Room Only", note: "Template only — rate entered at booking" },
  { id: "rp-2", code: "MAP", name: "Modified American Plan", mealPlan: "Breakfast", note: "Template only" },
  { id: "rp-3", code: "AP", name: "American Plan", mealPlan: "All Meals", note: "Template only" },
  { id: "rp-4", code: "CP", name: "Continental Plan", mealPlan: "Continental Breakfast", note: "Template only" },
];

export const pmsAgentRates = [
  { agent: "MakeMyTrip", roomType: "Deluxe", rate: 5800, validFrom: "2026-04-01", validTo: "2026-09-30" },
  { agent: "TCS Corporate", roomType: "Standard", rate: 4200, validFrom: "2026-01-01", validTo: "2026-12-31" },
  { agent: "Booking.com OTA", roomType: "Suite", rate: 10500, validFrom: "2026-06-01", validTo: "2026-08-31" },
];

export const pmsRateEntries = [
  { reservationId: "RES-1005", guest: "Emma Thompson", date: "2026-06-04", roomRate: 3389.83, meal: 2600, gst: 407.78, dayTotal: 6397.61, source: "Reverse Calc" },
  { reservationId: "RES-1005", guest: "Emma Thompson", date: "2026-06-05", roomRate: 3389.83, meal: 2600, gst: 407.78, dayTotal: 6397.61, source: "Reverse Calc" },
  { reservationId: "RES-1005", guest: "Emma Thompson", date: "2026-06-06", roomRate: 3389.83, meal: 2600, gst: 407.78, dayTotal: 6397.61, source: "Reverse Calc" },
  { reservationId: "RES-1001", guest: "Rajesh Kumar", date: "2026-06-01", roomRate: 4800, meal: 0, gst: 864, dayTotal: 5664, source: "Manual Entry" },
  { reservationId: "RES-1001", guest: "Rajesh Kumar", date: "2026-06-02", roomRate: 4800, meal: 0, gst: 864, dayTotal: 5664, source: "Manual Entry" },
  { reservationId: "RES-1007", guest: "Lisa Anderson", date: "2026-06-04", roomRate: 5800, meal: 1200, gst: 1260, dayTotal: 8260, source: "Agent Rate" },
];

export const pmsReverseCalcSummary = {
  totalPaidOnline: 18000,
  numberOfNights: 3,
  mealPlan: "MAP",
  mealChargesTotal: 6000,
  taxableRoomAmount: 10169.49,
  gstApplicableSlab: "12%",
  gstAmount: 1220.34,
  cgst: 610.17,
  sgst: 610.17,
  perNightRoomRate: 3389.83,
  grandTotalCheck: 19192.83,
  differenceAdjustment: -1192.83,
};

export const pmsReverseCalcBreakdown = [
  { date: "2026-06-04", roomRate: 3389.83, meal: 2600, gst: 407.78, dayTotal: 6397.61 },
  { date: "2026-06-05", roomRate: 3389.83, meal: 2600, gst: 407.78, dayTotal: 6397.61 },
  { date: "2026-06-06", roomRate: 3389.83, meal: 2600, gst: 407.78, dayTotal: 6397.61 },
];

export const pmsRates = pmsRateEntries;

export const pmsGstSlabs = [
  {
    tariffBand: "Up to ₹999",
    declaredTariff: "Up to ₹999 per night",
    gstRate: "Nil (0%)",
    cgst: "0%",
    sgst: "0%",
    hsn: "996311",
    notes: "Budget hotels — no GST",
  },
  {
    tariffBand: "₹1,000 to ₹7,499",
    declaredTariff: "₹1,000 – ₹7,499 per night",
    gstRate: "12%",
    cgst: "6%",
    sgst: "6%",
    hsn: "996311",
    notes: "Mid-range — most Indian hotels",
  },
  {
    tariffBand: "₹7,500 and above",
    declaredTariff: "₹7,500+ per night",
    gstRate: "18%",
    cgst: "9%",
    sgst: "9%",
    hsn: "996311",
    notes: "Luxury / 5-star hotels",
  },
  {
    tariffBand: "F&B / Restaurant",
    declaredTariff: "All food items",
    gstRate: "5%",
    cgst: "2.5%",
    sgst: "2.5%",
    hsn: "996331",
    notes: "All food items — no ITC",
  },
  {
    tariffBand: "Complimentary stay",
    declaredTariff: "COMP / FAM / zero revenue",
    gstRate: "Not applicable",
    cgst: "—",
    sgst: "—",
    hsn: "—",
    notes: "No GST on comp/FAM stays",
  },
];

/** §9.1 Meal plan types — Indian hotels */
export const pmsMealPlanTypes = [
  { code: "EP", name: "European Plan", mealsIncluded: "No meals", gst: "N/A", notes: "Room only — most flexible" },
  { code: "CP", name: "Continental Plan", mealsIncluded: "Breakfast only", gst: "5% on meal", notes: "Most common in Indian hotels" },
  { code: "BB", name: "Bed & Breakfast", mealsIncluded: "Breakfast only", gst: "5% on meal", notes: "Same as CP — international guests" },
  { code: "HB", name: "Half Board", mealsIncluded: "Breakfast + Dinner", gst: "5% on meals", notes: "European term — foreign guests" },
  { code: "MAP", name: "Modified American Plan", mealsIncluded: "Breakfast + Dinner", gst: "5% on meals", notes: "Popular in resorts" },
  { code: "AP", name: "American Plan", mealsIncluded: "All 3 meals", gst: "5% on meals", notes: "Full board — hill stations, resorts" },
  { code: "FB", name: "Full Board", mealsIncluded: "All 3 meals", gst: "5% on meals", notes: "Same as AP — international terminology" },
  { code: "AI", name: "All Inclusive", mealsIncluded: "Meals + Snacks + Drinks", gst: "5% on meals", notes: "Resort/wellness stays" },
  { code: "CUSTOM", name: "Custom Hotel Package", mealsIncluded: "As defined", gst: "As applicable", notes: "Festival packages, honeymoon" },
];

export const pmsMealPlans = pmsMealPlanTypes.map((p) => ({
  code: p.code,
  name: p.name,
  includes: p.mealsIncluded,
  gst: p.gst,
  notes: p.notes,
}));

/** §9 — Food plans configured for hotel (with per-person rates) */
export const pmsFoodPlansConfigured = [
  { id: "FP-1", code: "CP", name: "Continental Plan", adultRate: 450, childRate: 250, active: true },
  { id: "FP-2", code: "MAP", name: "Modified American Plan", adultRate: 800, childRate: 400, active: true },
  { id: "FP-3", code: "AP", name: "American Plan", adultRate: 1200, childRate: 600, active: true },
  { id: "FP-4", code: "EP", name: "European Plan", adultRate: 0, childRate: 0, active: true },
];

export const pmsReservationFoodPlans = [
  { reservationId: "RES-1005", guest: "Emma Thompson", mealPlan: "MAP", adults: 2, children: 1, checkIn: "2026-06-04", checkOut: "2026-06-06" },
  { reservationId: "RES-1001", guest: "Rajesh Kumar", mealPlan: "EP", adults: 2, children: 0, checkIn: "2026-06-01", checkOut: "2026-06-04" },
  { reservationId: "RES-1002", guest: "Sarah Chen", mealPlan: "AP", adults: 1, children: 0, checkIn: "2026-06-02", checkOut: "2026-06-05" },
];

export const pmsKitchenMealCount = {
  date: "2026-06-03",
  breakfast: { veg: 42, nonVeg: 18, jain: 6, total: 66 },
  lunch: { veg: 28, nonVeg: 12, jain: 4, total: 44 },
  dinner: { veg: 38, nonVeg: 22, jain: 5, total: 65 },
  totalCovers: 175,
};

export const pmsKitchenDietarySummary = [
  { code: "VEG", count: 48, meals: "Breakfast, Lunch, Dinner" },
  { code: "JAIN", count: 8, meals: "All meals — no onion/garlic" },
  { code: "HALAL", count: 6, meals: "Dinner only" },
  { code: "GLUTENFREE", count: 2, meals: "Breakfast" },
  { code: "DIABETIC", count: 3, meals: "All meals — low sugar" },
];

/** §10 — Dietary codes reference */
export const pmsDietaryCodes = [
  { code: "VEG", description: "Vegetarian — no meat, no eggs in some cases", commonGuests: "Most Indian guests" },
  { code: "JAIN", description: "Jain vegetarian — no root vegetables, no onion-garlic", commonGuests: "Jain community" },
  { code: "VEGAN", description: "Vegan — no animal products", commonGuests: "International guests, wellness" },
  { code: "HALAL", description: "Halal certified meat only", commonGuests: "Muslim guests, Middle East visitors" },
  { code: "NONVEG", description: "Non-vegetarian — all meats", commonGuests: "Guests who eat meat" },
  { code: "EGGETARIAN", description: "Vegetarian + eggs", commonGuests: "Some Indian guests" },
  { code: "GLUTENFREE", description: "Gluten-free kitchen preparation", commonGuests: "Medical requirement" },
  { code: "DIABETIC", description: "Low sugar, low GI foods", commonGuests: "Medical requirement" },
  { code: "LOWSODIUM", description: "Reduced salt preparation", commonGuests: "Medical / cardiac requirement" },
  { code: "NOOG", description: "No onion, no garlic", commonGuests: "Jain/Hindu religious requirement" },
  { code: "CONTINENTAL", description: "Western breakfast and cuisine", commonGuests: "International guests" },
  { code: "KOSHER", description: "Kosher certified only", commonGuests: "Jewish guests" },
  { code: "SOUTHINDIAN", description: "South Indian cuisine preference", commonGuests: "South Indian guests" },
];

export const pmsGuestDietary = [
  { guestId: "GST-001", guest: "Rajesh Kumar", codes: ["VEG", "NOOG"], notes: "Prefers South Indian breakfast", updated: "2026-06-01" },
  { guestId: "GST-002", guest: "Priya Nair", codes: ["JAIN"], notes: "Strict Jain — kitchen alert", updated: "2026-05-28" },
  { guestId: "GST-003", guest: "Sarah Chen", codes: ["HALAL", "CONTINENTAL"], notes: "Halal for dinner only", updated: "2026-06-02" },
];

export const pmsSpecialRequests = [
  { id: "SR-001", reservationId: "RES-1002", guest: "Sarah Chen", type: "Dietary", request: "Halal dinner, fruit basket on arrival", status: "Fulfilled" },
  { id: "SR-002", reservationId: "RES-1005", guest: "Emma Thompson", type: "Amenity", request: "Extra pillows, high floor", status: "Pending" },
  { id: "SR-003", reservationId: "RES-1001", guest: "Rajesh Kumar", type: "Dietary", request: "Pure veg — no onion garlic", status: "In Progress" },
];

/** §8.2 Reverse calc — API response shape (snake_case) */
export const pmsReverseCalcApiResponse = {
  meal_charges_total: 6000.0,
  taxable_room_amount: 10169.49,
  gst_applicable_slab: "12%",
  gst_amount: 1220.34,
  cgst: 610.17,
  sgst: 610.17,
  per_night_room_rate: 3389.83,
  per_night_breakdown: [
    { date: "2026-06-04", room_rate: 3389.83, meal: 2600.0, gst: 407.78, day_total: 6397.61 },
    { date: "2026-06-05", room_rate: 3389.83, meal: 2600.0, gst: 407.78, day_total: 6397.61 },
    { date: "2026-06-06", room_rate: 3389.83, meal: 2600.0, gst: 407.78, day_total: 6397.61 },
  ],
  grand_total_check: 19192.83,
  difference_adjustment: -1192.83,
};

export const pmsReservationsList = [
  {
    id: "RES-1001",
    guest: "Rajesh Kumar",
    mobile: "+91 98765 33333",
    aadhaar: "XXXX-XXXX-9012",
    room: "101",
    checkIn: "2026-06-01",
    checkOut: "2026-06-04",
    status: "Checked-In",
    code: "PAY",
    type: "Regular / Paying",
    rate: "₹4,800",
    gst: "12%",
    source: "Direct",
  },
  {
    id: "RES-1002",
    guest: "Sarah Chen",
    mobile: "+91 98765 44444",
    aadhaar: "Passport",
    room: "103",
    checkIn: "2026-06-02",
    checkOut: "2026-06-05",
    status: "Confirmed",
    code: "VIP",
    type: "VIP Guest",
    rate: "₹8,500",
    gst: "18%",
    source: "Direct",
  },
  {
    id: "RES-1003",
    guest: "Arjun Nair",
    mobile: "+91 98765 55555",
    aadhaar: "XXXX-XXXX-3344",
    room: "201",
    checkIn: "2026-06-03",
    checkOut: "2026-06-07",
    status: "Tentative",
    code: "CORP",
    type: "Corporate",
    rate: "₹4,500",
    gst: "18%",
    source: "Tech Solutions Pvt Ltd",
  },
  {
    id: "RES-1004",
    guest: "Lisa Anderson",
    mobile: "+91 98765 12121",
    aadhaar: "XXXX-XXXX-7788",
    room: "102",
    checkIn: "2026-06-02",
    checkOut: "2026-06-03",
    status: "Confirmed",
    code: "AGENT",
    type: "Travel Agent",
    rate: "₹5,800",
    gst: "12%",
    source: "MakeMyTrip",
  },
  {
    id: "RES-1005",
    guest: "Emma Thompson",
    mobile: "+91 98765 34343",
    aadhaar: "OTA Prepaid",
    room: "301",
    checkIn: "2026-06-04",
    checkOut: "2026-06-06",
    status: "Confirmed",
    code: "OTA",
    type: "OTA Booking",
    rate: "₹10,500",
    gst: "18%",
    source: "Booking.com",
  },
];

export const pmsReservationsToday = [
  { category: "Arrivals", guest: "Ambassador Patel", room: "301", time: "2:00 PM", code: "VIP", status: "Due-In" },
  { category: "Arrivals", guest: "Lisa Anderson", room: "102", time: "3:00 PM", code: "AGENT", status: "Due-In" },
  { category: "Departures", guest: "John Mitchell", room: "101", time: "11:00 AM", code: "PAY", status: "Due-Out" },
  { category: "In-House", guest: "Sarah Chen", room: "103", time: "—", code: "VIP", status: "Checked-In" },
];

export const pmsReservationsCarryover = [
  { id: "RES-0998", guest: "Long Stay Guest", room: "201", checkIn: "2025-03-15", fiscalYear: "2024-25", code: "PAY", status: "In-House" },
];

export const pmsReservationsVip = [
  {
    id: "VIP-01",
    guest: "Ambassador Patel",
    mobile: "+91 98765 66666",
    room: "301",
    checkIn: "2026-06-05",
    checkOut: "2026-06-08",
    status: "Confirmed",
    category: "VVIP",
    amenities: "Fruit basket, flowers, airport pickup",
    checklist: "4/6 complete",
  },
  {
    id: "VIP-02",
    guest: "Industrialist Mehta",
    mobile: "+91 98765 67676",
    room: "501",
    checkIn: "2026-06-06",
    checkOut: "2026-06-09",
    status: "Confirmed",
    category: "Repeat VIP",
    amenities: "Suite upgrade, turndown service",
    checklist: "2/6 complete",
  },
];

export const pmsVipArrivals = [
  { guest: "Ambassador Patel", room: "301", category: "VVIP", checkIn: "2026-06-05", departments: "HK, F&B, Security" },
  { guest: "Industrialist Mehta", room: "501", category: "Repeat VIP", checkIn: "2026-06-06", departments: "HK, Front Desk" },
];

export const pmsVipInHouse = [
  { guest: "Sarah Chen", room: "103", category: "VIP", since: "2026-06-02", amenities: "Welcome drink" },
];

export const pmsVipProfiles = [
  { guest: "Ambassador Patel", visits: 8, preferences: "Suite 501, late checkout", category: "VVIP" },
  { guest: "Industrialist Mehta", visits: 15, preferences: "Non-smoking, high floor", category: "Repeat VIP" },
];

export const pmsVipChecklist = [
  { item: "Room deep cleaned", status: "Complete", department: "Housekeeping" },
  { item: "Fruit basket placed", status: "Complete", department: "Housekeeping" },
  { item: "Welcome drink ready", status: "Pending", department: "Restaurant" },
  { item: "Security briefed", status: "Complete", department: "Security" },
  { item: "HOD alert sent", status: "Pending", department: "Front Desk" },
  { item: "Airport pickup confirmed", status: "Complete", department: "Front Desk" },
];

export const pmsReservationsFamily = [
  {
    id: "FF-01",
    guest: "Anita Sharma",
    mobile: "+91 98765 77777",
    room: "102",
    checkIn: "2026-06-08",
    checkOut: "2026-06-10",
    status: "Confirmed",
    relation: "Owner family",
    rate: "₹0",
    gst: "No",
    authorizedBy: "MD — STF-001",
  },
];

export const pmsReservationsComp = [
  {
    id: "COMP-01",
    guest: "Media Partner — Times Now",
    mobile: "+91 98765 88888",
    room: "201",
    checkIn: "2026-06-10",
    checkOut: "2026-06-11",
    status: "Approved",
    rate: "₹0",
    gst: "No",
    reason: "Media coverage partnership",
    approvedBy: "GM",
  },
];

export const pmsReservationsGovt = [
  {
    id: "GOVT-01",
    guest: "IAS Officer — Revenue Dept",
    mobile: "+91 98765 99999",
    room: "103",
    checkIn: "2026-06-12",
    checkOut: "2026-06-14",
    status: "Confirmed",
    department: "Maharashtra Revenue",
    rate: "₹2,500",
    gst: "12%",
    lpc: "LPC-2025-042",
  },
];

export const pmsGovtRates = [
  { department: "Indian Railways", rate: 2500, circular: "Railway Circular 2024/12" },
  { department: "Ministry of Health", rate: 3200, circular: "MoHFW Rate 2025/03" },
  { department: "State Police", rate: 2800, circular: "Maharashtra Home Dept 2025/01" },
];

export const pmsReservationsCorporate = [
  {
    id: "CORP-01",
    guest: "Infosys Delegation",
    mobile: "+91 98765 00000",
    gstin: "29AABCI1234Z1",
    rooms: 5,
    checkIn: "2026-06-15",
    checkOut: "2026-06-18",
    status: "Confirmed",
    company: "Infosys Ltd",
    rate: "₹4,200/room",
    payment: "Company credit",
  },
  {
    id: "CORP-02",
    guest: "Arjun Nair",
    mobile: "+91 98450 12345",
    gstin: "29XXXXX1234Z1",
    rooms: 1,
    checkIn: "2026-06-03",
    checkOut: "2026-06-07",
    status: "Tentative",
    company: "Tech Solutions Pvt Ltd",
    rate: "₹4,500",
    payment: "On checkout",
  },
];

export const pmsCompanies = [
  { id: "CO-01", name: "Infosys Ltd", gstin: "29AABCI1234Z1", creditBalance: 125000, reservations: 12 },
  { id: "CO-02", name: "Tech Solutions Pvt Ltd", gstin: "29XXXXX1234Z1", creditBalance: 45000, reservations: 5 },
];

export const pmsReservationsAgent = pmsReservationsList.filter((r) => r.code === "AGENT");
export const pmsReservationsOta = pmsReservationsList.filter((r) => r.code === "OTA");
export const pmsReservationsWalkin = [
  { id: "WALK-01", guest: "Amit Shah", mobile: "+91 98765 23232", room: "104", checkIn: "2026-06-02", rate: "₹5,200", status: "Checked-In", idVerified: "Yes" },
];
export const pmsReservationsGroup = [
  { id: "GRP-01", name: "TCS Corporate Retreat", rooms: 15, checkIn: "2026-06-10", rate: "₹4,200/room", status: "Confirmed" },
];

export const pmsCheckInOut = [
  { type: "Arrival", guest: "Lisa Anderson", room: "102", time: "2:00 PM", status: "Due-In" },
  { type: "Departure", guest: "John Mitchell", room: "101", time: "11:00 AM", status: "Due-Out" },
  { type: "In-House", guest: "Sarah Chen", room: "103", time: "—", status: "Checked-In" },
];

export const pmsGroups = [
  {
    id: "GRP-01",
    name: "TCS Corporate Retreat",
    rooms: 15,
    checkIn: "2026-06-10",
    checkOut: "2026-06-13",
    status: "Confirmed",
  },
  {
    id: "GRP-02",
    name: "Wedding Party — Sharma",
    rooms: 8,
    checkIn: "2026-06-15",
    checkOut: "2026-06-17",
    status: "Tentative",
  },
];

export const pmsGuests = [
  {
    id: "GST-001",
    name: "Rajesh Kumar",
    mobile: "+91 98765 11111",
    email: "rajesh.k@email.com",
    aadhaar: "XXXX-XXXX-4521",
    visits: 12,
  },
  {
    id: "GST-002",
    name: "Priya Nair",
    mobile: "+91 98765 22222",
    email: "priya.n@email.com",
    aadhaar: "XXXX-XXXX-7832",
    visits: 3,
  },
];

export const pmsOcrScans = [
  { id: "OCR-1", docType: "Aadhaar", guest: "Rajesh Kumar", status: "Verified", scannedAt: "2026-06-02 10:00" },
  { id: "OCR-2", docType: "PAN", guest: "Priya Nair", status: "Pending", scannedAt: "2026-06-02 11:30" },
  { id: "OCR-3", docType: "Passport (MRZ)", guest: "Sarah Chen", status: "Verified", scannedAt: "2026-06-02 09:15" },
];

export const pmsValidIdDocs = [
  { document: "Aadhaar Card", mandatory: "All Indian nationals", format: "12-digit UID" },
  { document: "Passport", mandatory: "Foreign nationals only", format: "MRZ via OCR" },
  { document: "Voter ID", mandatory: "Alternative ID", format: "EPIC number" },
  { document: "Driving License", mandatory: "Alternative ID", format: "State DL number" },
  { document: "PAN Card", mandatory: "Corporate billing", format: "10-character PAN" },
];

export const pmsCForms = [
  { id: "CF-001", guest: "Sarah Chen", nationality: "Singapore", passport: "E1234567", checkIn: "2026-06-02", status: "Submitted", policeStation: "Colaba PS" },
  { id: "CF-002", guest: "James Wilson", nationality: "UK", passport: "GB9876543", checkIn: "2026-06-03", status: "Pending", policeStation: "—" },
];

export const pmsFrontDesk = [
  { metric: "Arrivals Today", value: 8 },
  { metric: "Departures Today", value: 5 },
  { metric: "In-House", value: 42 },
  { metric: "OOO Rooms", value: 2 },
];

export const pmsFrontDeskTasks = [
  { id: "FD-1", type: "Walk-In", guest: "Amit Shah", room: "—", status: "Pending" },
  { id: "FD-2", type: "Room Move", guest: "Sarah Chen", room: "103→201", status: "Scheduled" },
  { id: "FD-3", type: "Wake-Up Call", guest: "John Mitchell", room: "101", status: "6:30 AM" },
];

export const pmsHousekeeping = [
  { room: "103", status: "Dirty", assignedTo: "Ravi Kumar", priority: "High" },
  { room: "102", status: "Clean", assignedTo: "Anita Desai", priority: "Normal" },
  { room: "301", status: "OOO", assignedTo: "—", priority: "Maintenance" },
  { room: "201", status: "Inspected", assignedTo: "Mohammed Ali", priority: "Normal" },
];

export const pmsMaintenance = [
  { id: "MNT-1", room: "301", issue: "AC not cooling", status: "Open", reported: "2026-06-01" },
  { id: "MNT-2", room: "105", issue: "Leaking tap", status: "In Progress", reported: "2026-06-02" },
];

export const pmsFolios = [
  {
    reservationId: "RES-1001",
    guest: "John Mitchell",
    room: "101",
    roomCharges: 13500,
    fbCharges: 2400,
    tax: 2862,
    total: 18762,
    balance: 5000,
    status: "Open",
  },
  {
    reservationId: "RES-1002",
    guest: "Sarah Chen",
    room: "103",
    roomCharges: 19500,
    fbCharges: 0,
    tax: 3510,
    total: 23010,
    balance: 23010,
    status: "Open",
  },
];

export const pmsFolioCharges = [
  { chargeId: "CHG-001", reservationId: "RES-1001", date: "2026-06-01", description: "Room — Deluxe", category: "Room", amount: 6500, gst: 1170, net: 7670, voided: false },
  { chargeId: "CHG-002", reservationId: "RES-1001", date: "2026-06-01", description: "Room — Deluxe", category: "Room", amount: 6500, gst: 1170, net: 7670, voided: false },
  { chargeId: "CHG-003", reservationId: "RES-1001", date: "2026-06-02", description: "Restaurant — Dinner", category: "F&B", amount: 2400, gst: 120, net: 2520, voided: false },
  { chargeId: "CHG-004", reservationId: "RES-1002", date: "2026-06-01", description: "Room — Suite", category: "Room", amount: 19500, gst: 3510, net: 23010, voided: false },
];

export const pmsFolioDetail = {
  reservationId: "RES-1001",
  guest: "John Mitchell",
  room: "101",
  checkIn: "2026-06-01",
  checkOut: "2026-06-03",
  charges: pmsFolioCharges.filter((c) => c.reservationId === "RES-1001"),
  subtotal: 15400,
  gstTotal: 2460,
  total: 17860,
  paymentsReceived: 13762,
  balance: 5000,
  status: "Open",
};

export const pmsFolioPreview = {
  reservationId: "RES-1001",
  guest: "John Mitchell",
  room: "101",
  lineItems: [
    { description: "Room charges (2 nights)", amount: 13000, gst: 2340 },
    { description: "F&B charges", amount: 2400, gst: 120 },
    { description: "Late checkout fee", amount: 500, gst: 90 },
  ],
  subtotal: 15900,
  cgst: 1275,
  sgst: 1275,
  total: 18450,
  advancePaid: 13762,
  balanceDue: 4688,
  gstSlab: "18%",
};

export const pmsFolioSettleResponse = {
  reservationId: "RES-1001",
  settled: true,
  finalAmount: 18762,
  checkoutTime: "2026-06-03T11:00:00+05:30",
  invoiceId: "INV-2025-001",
};

export const pmsPayments = [
  { id: "PAY-001", reservation: "RES-1001", method: "UPI", amount: 10000, status: "Success", date: "2026-06-01" },
  { id: "PAY-002", reservation: "RES-1001", method: "Cash", amount: 3762, status: "Success", date: "2026-06-02" },
  { id: "PAY-003", reservation: "RES-1002", method: "Card", amount: 5000, status: "Pending", date: "2026-06-02" },
];

export const pmsPaymentSummary = {
  reservationId: "RES-1001",
  guest: "John Mitchell",
  folioTotal: 18762,
  totalPaid: 13762,
  balance: 5000,
  payments: pmsPayments.filter((p) => p.reservation === "RES-1001"),
  advanceDeposits: [{ id: "ADV-001", amount: 5000, date: "2026-05-28", mode: "UPI" }],
  creditLedger: null,
};

export const pmsUpiQrResponse = {
  qrId: "UPI-QR-20260602-001",
  reservationId: "RES-1001",
  amount: 5000,
  upiString: "upi://pay?pa=hotel@upi&pn=Grand+Staybuddy&am=5000",
  qrImageUrl: "/demo/upi-qr.png",
  expiresAt: "2026-06-02T12:30:00+05:30",
  status: "Pending",
};

export const pmsUpiQrStatus = {
  qrId: "UPI-QR-20260602-001",
  status: "Success",
  txnRef: "UPI123456789",
  amount: 5000,
  paidAt: "2026-06-02T12:15:00+05:30",
};

export const pmsRazorpayLinkResponse = {
  linkId: "RZP-LNK-001",
  reservationId: "RES-1002",
  amount: 23010,
  shortUrl: "https://rzp.io/i/demo123",
  sentVia: "WhatsApp",
  status: "Sent",
  expiresAt: "2026-06-03T23:59:00+05:30",
};

export const pmsRazorpayLinkStatus = {
  linkId: "RZP-LNK-001",
  status: "Paid",
  amount: 23010,
  paidAt: "2026-06-02T18:45:00+05:30",
};

export const pmsPaymentRefundResponse = {
  refundId: "REF-001",
  originalPaymentId: "PAY-003",
  amount: 5000,
  mode: "Card",
  status: "Processed",
  reason: "Guest checkout early",
};

export const pmsInvoices = [
  { id: "INV-2025-001", reservationId: "RES-1001", guest: "John Mitchell", gst: "18%", amount: 18762, status: "Generated", date: "2026-06-02" },
  { id: "INV-2025-002", reservationId: "RES-1003", guest: "Emma Thompson", gst: "18%", amount: 24000, status: "Emailed", date: "2026-06-01" },
];

export const pmsInvoiceDetail = {
  invoiceNumber: "INV-2025-001",
  reservationId: "RES-1001",
  guest: "John Mitchell",
  gstin: "29XXXXX1234Z1",
  hotelGstin: "29AABCU9603R1ZM",
  hsn: "996311",
  taxableAmount: 15900,
  cgst: 1275,
  sgst: 1275,
  igst: 0,
  total: 18450,
  pdfUrl: "/demo/invoices/INV-2025-001.pdf",
  status: "Generated",
};

export const pmsProformaInvoice = {
  ...pmsInvoiceDetail,
  invoiceNumber: "PRO-2025-001",
  status: "Proforma",
  note: "Not a tax invoice — preview before checkout",
};

export const pmsGstMonthlyReport = {
  month: "May 2026",
  format: "GSTR-1",
  b2bInvoices: 12,
  b2cInvoices: 45,
  taxableValue: 2850000,
  cgst: 256500,
  sgst: 256500,
  igst: 0,
  totalGst: 513000,
  filingStatus: "Ready to file",
};

export const pmsHsnSummary = [
  { hsn: "996311", description: "Hotel accommodation", taxable: 1250000, cgst: 112500, sgst: 112500, igst: 0, totalGst: 225000 },
  { hsn: "996331", description: "Restaurant services", taxable: 485000, cgst: 12125, sgst: 12125, igst: 0, totalGst: 24250 },
  { hsn: "9963", description: "Other hospitality", taxable: 125000, cgst: 11250, sgst: 11250, igst: 0, totalGst: 22500 },
];

export const pmsHkDashboard = {
  vacant: 16,
  occupied: 5,
  dirty: 3,
  clean: 12,
  inspected: 8,
  ooo: 2,
  tasksPending: 4,
  tasksInProgress: 2,
  maintenanceOpen: 2,
};

export const pmsHkTasks = [
  { id: "HK-T-001", room: "103", type: "Checkout Clean", status: "Pending", assignedTo: "Ravi Kumar", priority: "High", createdAt: "2026-06-02 10:30" },
  { id: "HK-T-002", room: "105", type: "Stayover Clean", status: "In Progress", assignedTo: "Anita Desai", priority: "Normal", createdAt: "2026-06-02 09:00" },
  { id: "HK-T-003", room: "201", type: "Deep Clean", status: "Completed", assignedTo: "Mohammed Ali", priority: "Normal", createdAt: "2026-06-01 14:00" },
  { id: "HK-T-004", room: "301", type: "OOO Prep", status: "Pending", assignedTo: "—", priority: "High", createdAt: "2026-06-02 08:00" },
];

export const pmsLostFound = [
  { id: "LF-001", item: "Gold ring", room: "201", foundBy: "Ravi Kumar", date: "2026-06-01", status: "Unclaimed" },
  { id: "LF-002", item: "Mobile charger", room: "103", foundBy: "Anita Desai", date: "2026-06-02", status: "Returned" },
  { id: "LF-003", item: "Passport", room: "101", foundBy: "Sneha Reddy", date: "2026-06-02", status: "With Security" },
];

export const pmsMenuItems = [
  { id: "M-1", name: "Butter Chicken", category: "Main Course", price: 450, gst: "5%" },
  { id: "M-2", name: "Masala Dosa", category: "Breakfast", price: 180, gst: "5%" },
  { id: "M-3", name: "Kingfisher Premium", category: "Beverages", price: 350, gst: "18%" },
];

export const pmsKotOrders = [
  { id: "KOT-101", room: "101", items: 3, status: "Preparing", time: "12:45 PM" },
  { id: "KOT-102", room: "201", items: 2, status: "Served", time: "1:10 PM" },
];

export const pmsStaff = [
  { id: "STF-01", name: "Ravi Kumar", role: "Housekeeping", department: "HK", status: "Active" },
  { id: "STF-02", name: "Sneha Reddy", role: "Receptionist", department: "Front Office", status: "Active" },
  { id: "STF-03", name: "Vikram Singh", role: "Accountant", department: "Finance", status: "On Leave" },
];

export const pmsAttendance = [
  { staff: "Ravi Kumar", date: "2026-06-02", checkIn: "8:00 AM", checkOut: "—", status: "Present" },
  { staff: "Sneha Reddy", date: "2026-06-02", checkIn: "7:00 AM", checkOut: "—", status: "Present" },
  { staff: "Vikram Singh", date: "2026-06-02", checkIn: "—", checkOut: "—", status: "Leave" },
];

export const pmsReports = [
  { id: "night-audit", name: "Night Audit Report", type: "Operational", endpoint: "/reports/night-audit", lastRun: "2026-06-02 6:00 AM" },
  { id: "daily-revenue", name: "Daily Revenue Summary", type: "Financial", endpoint: "/reports/daily-revenue", lastRun: "2026-06-02 6:00 AM" },
  { id: "occupancy", name: "Occupancy Report", type: "Operational", endpoint: "/reports/occupancy", lastRun: "2026-06-02 6:00 AM" },
  { id: "in-house-list", name: "In-House Guest List", type: "Operational", endpoint: "/reports/in-house-list", lastRun: "2026-06-02 6:00 AM" },
  { id: "gst-summary", name: "GST Summary", type: "Financial", endpoint: "/reports/gst-summary", lastRun: "2026-06-01 11:00 PM" },
  { id: "ai-night-summary", name: "AI Night Summary", type: "AI", endpoint: "/reports/ai/night-summary", lastRun: "2026-06-02 5:00 AM" },
  { id: "ai-occupancy-forecast", name: "AI Occupancy Forecast", type: "AI", endpoint: "/reports/ai/occupancy-forecast", lastRun: "2026-06-02 5:00 AM" },
];

export const pmsDailyRevenue = {
  date: "2026-06-02",
  roomRevenue: 285000,
  fbRevenue: 48500,
  otherRevenue: 12000,
  total: 345500,
  gst: 51300,
  net: 294200,
};

export const pmsOccupancyReport = {
  period: "2026-06-01 to 2026-06-02",
  totalRooms: 25,
  roomsSold: 19,
  occupancyPercent: 76,
  adr: 6200,
  revpar: 4712,
};

export const pmsAiNightSummary = {
  date: "2026-06-02",
  summary:
    "Occupancy at 76% with strong F&B revenue. 3 VIP arrivals tomorrow. Housekeeping backlog cleared by 2 PM. No payment disputes.",
  generatedBy: "Ollama offline",
};

export const pmsOccupancyForecast = {
  horizon: "30 days",
  forecast: [
    { date: "2026-06-03", predicted: 78 },
    { date: "2026-06-04", predicted: 82 },
    { date: "2026-06-05", predicted: 85 },
    { date: "2026-06-06", predicted: 80 },
    { date: "2026-06-07", predicted: 72 },
  ],
};

export const pmsNightAuditStatus = {
  businessDate: "2026-06-02",
  auditComplete: false,
  pendingSteps: 1,
  lastRun: "2026-06-01 11:55 PM",
};

export const pmsNightAuditChecklist = [
  { item: "Post room charges for all in-house guests", status: "Complete" },
  { item: "Reconcile F&B charges", status: "Complete" },
  { item: "Payment reconciliation", status: "Complete" },
  { item: "No-show / cancellation processing", status: "Complete" },
  { item: "Close business date", status: "Pending" },
];

export const pmsCommunicationTemplates = [
  { id: "TPL-01", name: "Booking Confirmation", channel: "WhatsApp", body: "Dear {guest}, your booking {resId} is confirmed." },
  { id: "TPL-02", name: "Checkout Reminder", channel: "SMS", body: "Checkout time is 11 AM. Need late checkout? Reply YES." },
  { id: "TPL-03", name: "Invoice Email", channel: "Email", body: "Please find attached GST invoice for your stay." },
];

export const pmsPmsNotifications = [
  { id: "NTF-01", title: "Guest call — Room 101", message: "John Mitchell calling reception", read: false, type: "guest-call", time: "2:20 PM" },
  { id: "NTF-02", title: "Checkout request — Room 103", message: "Sarah Chen requested checkout via app", read: false, type: "guest-app", time: "1:40 PM" },
  { id: "NTF-03", title: "Night audit pending", message: "Business date rollover not completed", read: true, type: "system", time: "11:55 PM" },
];

export const pmsNightAudit = [
  { step: "Room charges posted", status: "Complete", time: "11:45 PM" },
  { step: "F&B charges reconciled", status: "Complete", time: "11:50 PM" },
  { step: "Payment reconciliation", status: "Complete", time: "11:55 PM" },
  { step: "Business date rollover", status: "Pending", time: "—" },
];

export const pmsAiModules = [
  { module: "Rates", feature: "AI Rate Suggestion", model: "ML.NET offline", status: "Active" },
  { module: "Reports", feature: "Demand Forecast", model: "ML.NET offline", status: "Active" },
  { module: "Reports", feature: "AI Operational Report", model: "LLM + local", status: "Active" },
  { module: "Guests", feature: "Guest Upsell Insights", model: "ML.NET offline", status: "Active" },
];

export const pmsGuestAppChat = [
  { threadId: "TH-01", id: "CH-01", guest: "John Mitchell", room: "101", lastMessage: "Extra towels please", unread: 1, time: "2:15 PM" },
  { threadId: "TH-02", id: "CH-02", guest: "Sarah Chen", room: "103", lastMessage: "Checkout at 2 PM?", unread: 0, time: "1:40 PM" },
];

export const pmsGuestChatMessages = [
  { id: "MSG-1", threadId: "TH-01", from: "guest", text: "Extra towels please", time: "2:10 PM" },
  { id: "MSG-2", threadId: "TH-01", from: "reception", text: "Housekeeping is on the way to room 101.", time: "2:12 PM" },
  { id: "MSG-3", threadId: "TH-01", from: "guest", text: "Thank you!", time: "2:15 PM" },
];

export const pmsActiveCalls = [
  { callId: "CALL-001", room: "101", guest: "John Mitchell", status: "Ringing", startedAt: "2:20 PM" },
];

export const pmsCallLog = [
  { callId: "CALL-001", room: "101", guest: "John Mitchell", status: "Missed", duration: "0:00", time: "2:20 PM" },
  { callId: "CALL-002", room: "103", guest: "Sarah Chen", status: "Answered", duration: "2:45", time: "1:30 PM" },
];

export const pmsGuestProfile = {
  guestId: "GST-001",
  name: "John Mitchell",
  room: "101",
  reservationId: "RES-1001",
  checkIn: "2026-06-01",
  checkOut: "2026-06-03",
  mobile: "+91 98765 43210",
  nationality: "INDIAN",
  folioBalance: 5000,
};

export const pmsGuestReservationApp = {
  reservationId: "RES-1001",
  room: "101",
  roomType: "Deluxe",
  checkIn: "2026-06-01",
  checkOut: "2026-06-03",
  adults: 2,
  mealPlan: "MAP",
  folioBalance: 5000,
  status: "Checked-In",
};

export const pmsGuestServices = [
  { code: "room-service", name: "Room Service", available: true },
  { code: "laundry", name: "Laundry", available: true },
  { code: "housekeeping", name: "Housekeeping", available: true },
  { code: "spa", name: "Spa Booking", available: false },
];

export const pmsGuestAppFolio = {
  reservationId: "RES-1001",
  room: "101",
  charges: [
    { description: "Room — Deluxe (2 nights)", amount: 13000 },
    { description: "MAP meal plan", amount: 2400 },
  ],
  gst: 2772,
  total: 18172,
  paid: 13172,
  balance: 5000,
};

export const pmsHotelInfo = {
  name: "Grand Staybuddy Hotel",
  wifi: { ssid: "Staybuddy_Guest", password: "welcome2026" },
  restaurant: { name: "Spice Route", hours: "7:00 AM — 11:00 PM" },
  checkout: "11:00 AM",
  amenities: ["Pool", "Gym", "Spa", "Business Centre"],
};

export const pmsRoomControls = {
  room: "101",
  ac: { enabled: true, temperature: 22, mode: "Cool" },
  lights: { enabled: true, level: "Dimmed" },
  tv: { enabled: true, channel: "Hospitality Info" },
  dnd: false,
  curtain: "Closed",
};

export const pmsGuestSelfService = [
  { id: "SS-01", guest: "John Mitchell", room: "101", request: "Extra towels", status: "In Progress", time: "2:15 PM" },
  { id: "SS-02", guest: "Sarah Chen", room: "103", request: "Late checkout", status: "Approved", time: "1:40 PM" },
];

export const pmsSmartRoom = [
  { room: "101", ac: "22°C", lights: "Dimmed", tv: "On", curtain: "Closed", tablet: "Online" },
  { room: "103", ac: "24°C", lights: "Off", tv: "Off", curtain: "Open", tablet: "Online" },
];

/** Mobile PMS — Arrival / Departure / In-House list cards */
export const pmsArrivalList = [
  {
    id: "ARR-1",
    salutation: "Mr",
    guestName: "gyjgh",
    reservationId: "N480467C1570D",
    folioNo: "1502",
    checkIn: "2026-06-03",
    checkOut: "2026-06-04",
    checkInLabel: "Jun 03",
    checkOutLabel: "Jun 04",
    nights: 1,
    roomType: "Citi Boutique",
    roomNo: "10",
    adults: 2,
    children: 2,
    status: "Confirmed Reservation",
    total: 150,
    balance: 150,
    period: "today",
    mobile: "+91 98765 10001",
  },
  {
    id: "ARR-2",
    salutation: "Mr",
    guestName: "Amar Singh",
    reservationId: "S78BC67D2FB62",
    folioNo: "1572",
    checkIn: "2026-06-03",
    checkOut: "2026-06-06",
    checkInLabel: "Jun 03",
    checkOutLabel: "Jun 06",
    nights: 3,
    roomType: "Delux Bed Room",
    roomNo: "104",
    adults: 2,
    children: 0,
    status: "Confirmed Reservation",
    total: 5925,
    balance: 5925,
    period: "today",
    mobile: "+91 98765 10002",
  },
  {
    id: "ARR-3",
    salutation: "Ms",
    guestName: "Maria Santos",
    reservationId: "A12FF67D88A01",
    folioNo: "1580",
    checkIn: "2026-06-04",
    checkOut: "2026-06-05",
    checkInLabel: "Jun 04",
    checkOutLabel: "Jun 05",
    nights: 1,
    roomType: "Suite",
    roomNo: "201",
    adults: 1,
    children: 0,
    status: "Confirmed Reservation",
    total: 12000,
    balance: 0,
    period: "tomorrow",
    mobile: "+91 98765 10003",
  },
];

export const pmsDepartureList = [
  {
    id: "DEP-1",
    salutation: "Mr",
    guestName: "Sonu Kumar",
    reservationId: "T14BB67D16983",
    folioNo: "1540",
    checkIn: "2026-06-01",
    checkOut: "2026-06-03",
    checkInLabel: "Jun 01",
    checkOutLabel: "Jun 03",
    nights: 2,
    roomType: "Deluxe room",
    roomNo: "106",
    adults: 2,
    children: 1,
    status: "Due Out",
    total: 3421.55,
    balance: 3421.55,
    period: "today",
  },
  {
    id: "DEP-2",
    salutation: "Ms",
    guestName: "Maria Beatriz Santos",
    reservationId: "F22AA67D44102",
    folioNo: "1544",
    checkIn: "2026-06-02",
    checkOut: "2026-06-04",
    checkInLabel: "Jun 02",
    checkOutLabel: "Jun 04",
    nights: 2,
    roomType: "Standard",
    roomNo: "102",
    adults: 1,
    children: 0,
    status: "Due Out",
    total: 8500,
    balance: 1200,
    period: "tomorrow",
  },
];

export const pmsInHouseList = [
  {
    id: "IH-1",
    salutation: "Mr",
    guestName: "Alex Zaviiskyi",
    reservationId: "FF17F67D03D1A",
    folioNo: "1553",
    checkIn: "2026-06-02",
    checkOut: "2026-06-03",
    checkInLabel: "Jun 02",
    checkOutLabel: "Jun 03",
    nights: 1,
    roomType: "DULEX NEW",
    roomNo: "8197",
    adults: 1,
    children: 0,
    status: "Arrived",
    total: 28750,
    balance: 28750,
    period: "today",
  },
  {
    id: "IH-2",
    salutation: "Mr",
    guestName: "Alexander Diao",
    reservationId: "BB29F67D91C44",
    folioNo: "1558",
    checkIn: "2026-06-01",
    checkOut: "2026-06-04",
    checkInLabel: "Jun 01",
    checkOutLabel: "Jun 04",
    nights: 3,
    roomType: "Family suite",
    roomNo: "302",
    adults: 4,
    children: 1,
    status: "Stayover",
    total: 45000,
    balance: 8500,
    period: "today",
  },
  {
    id: "IH-3",
    salutation: "Mr",
    guestName: "Rajesh Kumar",
    reservationId: "RES-1001",
    folioNo: "1501",
    checkIn: "2026-06-01",
    checkOut: "2026-06-04",
    checkInLabel: "Jun 01",
    checkOutLabel: "Jun 04",
    nights: 3,
    roomType: "Standard",
    roomNo: "101",
    adults: 2,
    children: 0,
    status: "Stayover",
    total: 14400,
    balance: 0,
    period: "today",
    mobile: "+91 98765 33333",
  },
];

export const pmsSubscriptionPlans = [
  { id: "starter", name: "Starter", price: "₹4,999/mo", rooms: 25, restaurant: false },
  { id: "professional", name: "Professional", price: "₹9,999/mo", rooms: 75, restaurant: true },
  { id: "enterprise", name: "Enterprise Pro", price: "₹19,999/mo", rooms: "Unlimited", restaurant: true },
];

export const GLOBAL_RESPONSE_FORMAT = {
  success: true,
  data: {},
  message: "Human readable message",
  errors: [],
  timestamp: "2025-05-08T10:00:00+05:30",
  hotel_id: 1,
  fiscal_year: 2025,
};
