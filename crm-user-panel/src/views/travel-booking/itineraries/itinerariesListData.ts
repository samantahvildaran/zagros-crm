export type Itinerary = {
  name: string;
  trip: string;
  days: string;
  activities: string;
  // Stacked avatars in the "Shared With" cell.
  avatars: string[];
  status: string;
  badge: string;
  icon: string;
};

export const ITINERARIES: Itinerary[] = [
  {
    name: "London Business Itinerary",
    trip: "London Business Trip",
    days: "4 days",
    activities: "12 activities",
    avatars: [
      "assets/img/avatar/avatar-04.jpg",
    ],
    status: "Finalized",
    badge: "badge-success",
    icon: "",
  },
  {
    name: "Bali Retreat Schedule",
    trip: "Bali Team Retreat",
    days: "7 days",
    activities: "24 activities",
    avatars: [
      "assets/img/avatar/avatar-12.jpg",
      "assets/img/avatar/avatar-15.jpg",
    ],
    status: "Draft",
    badge: "badge-neutral",
    icon: "",
  },
  {
    name: "Tokyo Product Summit",
    trip: "Tokyo Product Summit",
    days: "5 days",
    activities: "18 activities",
    avatars: [
      "assets/img/avatar/avatar-06.jpg",
    ],
    status: "Finalized",
    badge: "badge-success",
    icon: "",
  },
  {
    name: "Paris Client Visit",
    trip: "Paris Client Visit",
    days: "3 days",
    activities: "9 activities",
    avatars: [
      "assets/img/avatar/avatar-08.jpg",
    ],
    status: "Pending",
    badge: "badge-warning",
    icon: "",
  },
  {
    name: "New York Sales Kickoff",
    trip: "New York Sales Kickoff",
    days: "4 days",
    activities: "15 activities",
    avatars: [
      "assets/img/avatar/avatar-10.jpg",
      "assets/img/avatar/avatar-11.jpg",
    ],
    status: "Finalized",
    badge: "badge-success",
    icon: "",
  },
  {
    name: "Berlin Engineering Offsite",
    trip: "Berlin Engineering Offsite",
    days: "6 days",
    activities: "21 activities",
    avatars: [
      "assets/img/avatar/avatar-13.jpg",
    ],
    status: "Draft",
    badge: "badge-neutral",
    icon: "",
  },
  {
    name: "Sydney APAC Conference",
    trip: "Sydney APAC Conference",
    days: "8 days",
    activities: "27 activities",
    avatars: [
      "assets/img/avatar/avatar-01.jpg",
      "assets/img/avatar/avatar-02.jpg",
    ],
    status: "Finalized",
    badge: "badge-success",
    icon: "",
  },
  {
    name: "Dubai Investor Roadshow",
    trip: "Dubai Investor Roadshow",
    days: "3 days",
    activities: "11 activities",
    avatars: [
      "assets/img/avatar/avatar-05.jpg",
    ],
    status: "Cancelled",
    badge: "badge-danger",
    icon: "",
  },
  {
    name: "Toronto Partner Meetup",
    trip: "Toronto Partner Meetup",
    days: "2 days",
    activities: "7 activities",
    avatars: [
      "assets/img/avatar/avatar-09.jpg",
    ],
    status: "Pending",
    badge: "badge-warning",
    icon: "",
  },
];

export const ITINERARY_STATUSES = ["Finalized", "Pending", "Draft", "Cancelled"];
export const TRIP_LENGTHS = ["1-3 days", "4-6 days", "7+ days"];
export const SHARING_OPTIONS = [
  "All Itineraries",
  "Shared with Others",
  "Not Shared",
];

export const daysOf = (itinerary: Itinerary) =>
  Number(itinerary.days.replace(/[^0-9]/g, "")) || 0;
export const lengthBandOf = (itinerary: Itinerary) => {
  const days = daysOf(itinerary);
  if (days <= 3) return "1-3 days";
  return days <= 6 ? "4-6 days" : "7+ days";
};
export const sharingOf = (itinerary: Itinerary) =>
  itinerary.avatars.length > 1 ? "Shared with Others" : "Not Shared";

export const ITINERARY_FILTERS = {
  checks: {
    Status: { options: ITINERARY_STATUSES, initial: ["Finalized", "Pending"] },
    Length: { options: TRIP_LENGTHS, initial: ["4-6 days"] },
  },
  selects: { sharing: { options: SHARING_OPTIONS } },
  ranges: {},
  tags: { options: [], initial: [] },
};
