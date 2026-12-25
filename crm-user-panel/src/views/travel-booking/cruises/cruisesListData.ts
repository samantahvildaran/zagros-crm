export type Cruise = {
  no: string;
  line: string;
  fromPort: string;
  toPort: string;
  ship: string;
  departure: string;
  ret: string;
  cabins: string;
  occupancy: string;
  status: string;
  badge: string;
  icon: string;
  // Grid-card fields.
  image: string;
  chip: string;
  chipIcon: string;
};

export const CRUISES: Cruise[] = [
  {
    no: "RC 3041",
    line: "Royal Caribbean",
    fromPort: "Miami",
    toPort: "Nassau",
    ship: "Symphony of the Seas",
    departure: "Jul 25, 4:00 PM",
    ret: "Jul 29, 8:00 AM",
    cabins: "2,180 / 2,435",
    occupancy: "90%",
    status: "On Schedule",
    badge: "badge-success",
    icon: "icon-check-circle",
    image: "assets/img/cruise/cruise-1.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
  {
    no: "CN 1187",
    line: "Carnival",
    fromPort: "Galveston",
    toPort: "Cozumel",
    ship: "Carnival Vista",
    departure: "Jul 26, 5:30 PM",
    ret: "Jul 31, 7:00 AM",
    cabins: "1,910 / 2,050",
    occupancy: "93%",
    status: "Delayed 2h",
    badge: "badge-warning",
    icon: "icon-clock",
    image: "assets/img/cruise/cruise-2.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
  {
    no: "NC 2210",
    line: "Norwegian",
    fromPort: "Barcelona",
    toPort: "Rome",
    ship: "Norwegian Epic",
    departure: "Jul 24, 6:00 PM",
    ret: "Aug 1, 9:00 AM",
    cabins: "3,890 / 4,100",
    occupancy: "95%",
    status: "Cancelled",
    badge: "badge-danger",
    icon: "icon-x-circle",
    image: "assets/img/cruise/cruise-3.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
  {
    no: "MS 0876",
    line: "MSC Cruises",
    fromPort: "Venice",
    toPort: "Santorini",
    ship: "MSC Seaside",
    departure: "Jul 27, 3:00 PM",
    ret: "Aug 3, 8:00 AM",
    cabins: "4,050 / 4,140",
    occupancy: "98%",
    status: "On Schedule",
    badge: "badge-success",
    icon: "icon-check-circle",
    image: "assets/img/cruise/cruise-4.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
  {
    no: "PR 4402",
    line: "Princess Cruises",
    fromPort: "Vancouver",
    toPort: "Juneau",
    ship: "Diamond Princess",
    departure: "Jul 28, 5:00 PM",
    ret: "Aug 4, 7:00 AM",
    cabins: "2,540 / 2,670",
    occupancy: "95%",
    status: "Boarding",
    badge: "badge-neutral",
    icon: "icon-door-open",
    image: "assets/img/cruise/cruise-5.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
  {
    no: "RC 3055",
    line: "Royal Caribbean",
    fromPort: "Fort Lauderdale",
    toPort: "Cozumel",
    ship: "Wonder of the Seas",
    departure: "Jul 29, 4:30 PM",
    ret: "Aug 3, 7:00 AM",
    cabins: "5,410 / 5,734",
    occupancy: "94%",
    status: "On Schedule",
    badge: "badge-success",
    icon: "icon-check-circle",
    image: "assets/img/cruise/cruise-6.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
  {
    no: "CN 1203",
    line: "Carnival",
    fromPort: "New Orleans",
    toPort: "Progreso",
    ship: "Carnival Dream",
    departure: "Jul 30, 5:00 PM",
    ret: "Aug 4, 8:00 AM",
    cabins: "3,270 / 3,646",
    occupancy: "90%",
    status: "Boarding",
    badge: "badge-neutral",
    icon: "icon-door-open",
    image: "assets/img/cruise/cruise-7.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
  {
    no: "NC 2231",
    line: "Norwegian",
    fromPort: "Athens",
    toPort: "Mykonos",
    ship: "Norwegian Jade",
    departure: "Jul 31, 6:30 PM",
    ret: "Aug 7, 9:00 AM",
    cabins: "2,180 / 2,376",
    occupancy: "92%",
    status: "Delayed 1h",
    badge: "badge-warning",
    icon: "icon-clock",
    image: "assets/img/cruise/cruise-8.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
  {
    no: "MS 0891",
    line: "MSC Cruises",
    fromPort: "Naples",
    toPort: "Palermo",
    ship: "MSC Fantasia",
    departure: "Aug 1, 3:30 PM",
    ret: "Aug 6, 8:00 AM",
    cabins: "3,480 / 3,880",
    occupancy: "90%",
    status: "Cancelled",
    badge: "badge-danger",
    icon: "icon-x-circle",
    image: "assets/img/cruise/cruise-1.jpg",
    chip: "is-primary",
    chipIcon: "icon-ship",
  },
];

export const CRUISE_STATUSES = ["On Schedule", "Delayed", "Boarding", "Cancelled"];
export const CRUISE_LINES = [
  "Royal Caribbean",
  "Carnival",
  "Norwegian",
  "MSC Cruises",
  "Princess Cruises",
];
export const CABIN_CLASSES = ["Interior", "Ocean View", "Balcony", "Suite"];

export const occupancyOf = (cruise: Cruise) =>
  Number(cruise.occupancy.replace(/[^0-9]/g, "")) || 0;
// "Delayed 2h" filters under "Delayed".
export const statusGroupOf = (cruise: Cruise) =>
  cruise.status.startsWith("Delayed") ? "Delayed" : cruise.status;

export const CRUISE_FILTERS = {
  checks: {
    Status: { options: CRUISE_STATUSES, initial: ["On Schedule", "Delayed"] },
    "Cruise Line": { options: CRUISE_LINES, initial: [] },
    "Cabin Class": { options: CABIN_CLASSES, initial: [] },
  },
  selects: {},
  ranges: { occupancy: { min: 0, max: 100 } },
  tags: { options: [], initial: [] },
};
