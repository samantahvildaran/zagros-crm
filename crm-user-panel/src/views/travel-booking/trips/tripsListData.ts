export type Trip = {
  id: string;
  name: string;
  traveler: string;
  avatar: string;
  destination: string;
  dates: string;
  type: string;
  typeBadge: string;
  budget: string;
  status: string;
  badge: string;
  icon: string;
};

export const TRIPS: Trip[] = [
  {
    id: "London Business Trip",
    name: "London Business Trip",
    traveler: "Renee Foster",
    avatar: "assets/img/avatar/avatar-04.jpg",
    destination: "London, UK",
    dates: "Jul 22–26",
    type: "Business",
    typeBadge: "badge-primary",
    budget: "$4,200",
    status: "Upcoming",
    badge: "badge-info",
    icon: "",
  },
  {
    id: "Bali Team Retreat",
    name: "Bali Team Retreat",
    traveler: "Marco Diaz + 11",
    avatar: "assets/img/avatar/avatar-12.jpg",
    destination: "Bali, Indonesia",
    dates: "Aug 4–10",
    type: "Group",
    typeBadge: "badge-accent",
    budget: "$18,400",
    status: "Planning",
    badge: "badge-neutral",
    icon: "",
  },
  {
    id: "Tokyo Vacation",
    name: "Tokyo Vacation",
    traveler: "Nora Whitfield",
    avatar: "assets/img/avatar/avatar-05.jpg",
    destination: "Tokyo, Japan",
    dates: "Jun 10–20",
    type: "Leisure",
    typeBadge: "badge-success",
    budget: "$6,800",
    status: "Completed",
    badge: "badge-success",
    icon: "",
  },
  {
    id: "Barcelona Conference",
    name: "Barcelona Conference",
    traveler: "Ahmed Hassan",
    avatar: "assets/img/avatar/avatar-08.jpg",
    destination: "Barcelona, Spain",
    dates: "Sep 2–5",
    type: "Business",
    typeBadge: "badge-primary",
    budget: "$3,150",
    status: "Upcoming",
    badge: "badge-info",
    icon: "",
  },
  {
    id: "Swiss Alps Getaway",
    name: "Swiss Alps Getaway",
    traveler: "Elena Petrova",
    avatar: "assets/img/avatar/avatar-11.jpg",
    destination: "Zermatt, Switzerland",
    dates: "Dec 18–27",
    type: "Leisure",
    typeBadge: "badge-success",
    budget: "$9,750",
    status: "Planning",
    badge: "badge-neutral",
    icon: "",
  },
  {
    id: "Dubai Sales Summit",
    name: "Dubai Sales Summit",
    traveler: "David Okafor",
    avatar: "assets/img/avatar/avatar-19.jpg",
    destination: "Dubai, UAE",
    dates: "Aug 14–18",
    type: "Business",
    typeBadge: "badge-primary",
    budget: "$5,600",
    status: "Upcoming",
    badge: "badge-info",
    icon: "",
  },
  {
    id: "Cape Town Safari",
    name: "Cape Town Safari",
    traveler: "Sofia Martinez",
    avatar: "assets/img/avatar/avatar-02.jpg",
    destination: "Cape Town, South Africa",
    dates: "May 3–12",
    type: "Leisure",
    typeBadge: "badge-success",
    budget: "$7,300",
    status: "Completed",
    badge: "badge-success",
    icon: "",
  },
  {
    id: "New York Offsite",
    name: "New York Offsite",
    traveler: "James Whitfield + 7",
    avatar: "assets/img/avatar/avatar-14.jpg",
    destination: "New York, USA",
    dates: "Oct 6–9",
    type: "Group",
    typeBadge: "badge-accent",
    budget: "$14,200",
    status: "Planning",
    badge: "badge-neutral",
    icon: "",
  },
  {
    id: "Kyoto Cultural Tour",
    name: "Kyoto Cultural Tour",
    traveler: "Aiko Tanaka",
    avatar: "assets/img/avatar/avatar-07.jpg",
    destination: "Kyoto, Japan",
    dates: "Apr 2–9",
    type: "Leisure",
    typeBadge: "badge-success",
    budget: "$4,950",
    status: "Completed",
    badge: "badge-success",
    icon: "",
  },
  {
    id: "Singapore Client Visit",
    name: "Singapore Client Visit",
    traveler: "Ravi Chandran",
    avatar: "assets/img/avatar/avatar-20.jpg",
    destination: "Singapore",
    dates: "Jul 29–31",
    type: "Business",
    typeBadge: "badge-primary",
    budget: "$2,890",
    status: "Upcoming",
    badge: "badge-info",
    icon: "",
  },
];

export const TRIP_STATUSES = ["Upcoming", "Planning", "Completed"];
export const TRIP_TYPES = ["Business", "Leisure", "Group"];

export const budgetOf = (trip: Trip) => Number(trip.budget.replace(/[^0-9.]/g, "")) || 0;

export const TRIP_FILTERS = {
  checks: {
    Status: { options: TRIP_STATUSES, initial: ["Upcoming"] },
    Type: { options: TRIP_TYPES, initial: ["Business", "Leisure"] },
  },
  selects: {},
  ranges: { budget: { min: 0, max: 18400, prefix: "$" } },
  tags: { options: [], initial: [] },
};
