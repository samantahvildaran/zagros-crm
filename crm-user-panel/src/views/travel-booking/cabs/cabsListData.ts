export type Cab = {
  no: string;
  rider: string;
  fromPlace: string;
  toPlace: string;
  pickup: string;
  vehicle: string;
  driver: string;
  fare: string;
  status: string;
  badge: string;
  icon: string;
  // Grid-card fields.
  image: string;
  chip: string;
  chipIcon: string;
};

export const CABS: Cab[] = [
  {
    no: "CB 5021",
    rider: "Renee Foster",
    fromPlace: "JFK Airport",
    toPlace: "Manhattan",
    pickup: "Jul 22, 6:20 PM",
    vehicle: "Sedan · Toyota Camry",
    driver: "Marcus Diaz",
    fare: "$48.20",
    status: "En Route",
    badge: "badge-warning",
    icon: "icon-clock",
    image: "assets/img/cab/cab-1.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
  {
    no: "CB 5019",
    rider: "Owen Ng",
    fromPlace: "Downtown Hotel",
    toPlace: "Convention Center",
    pickup: "Jul 22, 4:05 PM",
    vehicle: "SUV · Ford Explorer",
    driver: "Priya Sharma",
    fare: "$22.75",
    status: "Completed",
    badge: "badge-success",
    icon: "icon-check-circle",
    image: "assets/img/cab/cab-2.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
  {
    no: "CB 5013",
    rider: "Sofia Reyes",
    fromPlace: "Airport Terminal 2",
    toPlace: "Riverside Suites",
    pickup: "Jul 22, 2:40 PM",
    vehicle: "Luxury · Mercedes E-Class",
    driver: "James Miller",
    fare: "$76.00",
    status: "Cancelled",
    badge: "badge-danger",
    icon: "icon-x-circle",
    image: "assets/img/cab/cab-3.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
  {
    no: "CB 5008",
    rider: "Grace Muller",
    fromPlace: "Union Station",
    toPlace: "Tech Park",
    pickup: "Jul 22, 9:15 AM",
    vehicle: "Sedan · Honda Accord",
    driver: "Liam Osei",
    fare: "$18.40",
    status: "Completed",
    badge: "badge-success",
    icon: "icon-check-circle",
    image: "assets/img/cab/cab-4.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
  {
    no: "CB 5027",
    rider: "Noah Patel",
    fromPlace: "Grand Central",
    toPlace: "Brooklyn Heights",
    pickup: "Jul 22, 7:50 PM",
    vehicle: "Van · Chrysler Pacifica",
    driver: "Aisha Rahman",
    fare: "$34.60",
    status: "Requested",
    badge: "badge-neutral",
    icon: "icon-hourglass",
    image: "assets/img/cab/cab-5.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
  {
    no: "CB 5033",
    rider: "Isabella Cruz",
    fromPlace: "Times Square",
    toPlace: "LaGuardia Airport",
    pickup: "Jul 22, 11:05 AM",
    vehicle: "Sedan · Nissan Altima",
    driver: "Derek Cho",
    fare: "$29.90",
    status: "Completed",
    badge: "badge-success",
    icon: "icon-check-circle",
    image: "assets/img/cab/cab-6.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
  {
    no: "CB 5029",
    rider: "Ethan Brooks",
    fromPlace: "Financial District",
    toPlace: "Brooklyn Bridge Park",
    pickup: "Jul 22, 5:35 PM",
    vehicle: "SUV · Chevrolet Tahoe",
    driver: "Natalie Wong",
    fare: "$16.75",
    status: "En Route",
    badge: "badge-warning",
    icon: "icon-clock",
    image: "assets/img/cab/cab-7.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
  {
    no: "CB 5006",
    rider: "Maya Lindqvist",
    fromPlace: "Central Park West",
    toPlace: "Newark Airport",
    pickup: "Jul 22, 1:15 PM",
    vehicle: "Luxury · BMW 7 Series",
    driver: "Victor Alonso",
    fare: "$92.50",
    status: "Cancelled",
    badge: "badge-danger",
    icon: "icon-x-circle",
    image: "assets/img/cab/cab-8.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
  {
    no: "CB 5044",
    rider: "Jonah Whitaker",
    fromPlace: "Chelsea Market",
    toPlace: "Queens Museum",
    pickup: "Jul 22, 8:40 PM",
    vehicle: "Van · Toyota Sienna",
    driver: "Sara Kim",
    fare: "$26.30",
    status: "Requested",
    badge: "badge-neutral",
    icon: "icon-hourglass",
    image: "assets/img/cab/cab-3.jpg",
    chip: "is-primary",
    chipIcon: "icon-car",
  },
];

export const CAB_STATUSES = ["Requested", "En Route", "Completed", "Cancelled"];
export const CAB_TYPES = ["Sedan", "SUV", "Van", "Luxury"];
export const CAB_OPERATORS = ["Uber", "Lyft", "Ola", "Grab", "Local Fleet"];

export const fareOf = (cab: Cab) => Number(cab.fare.replace(/[^0-9.]/g, "")) || 0;
// "Sedan · Toyota Camry" -> "Sedan".
export const typeOf = (cab: Cab) => cab.vehicle.split(" ")[0];

export const CAB_FILTERS = {
  checks: {
    Status: { options: CAB_STATUSES, initial: ["En Route", "Completed"] },
    Operator: { options: CAB_OPERATORS, initial: [] },
    "Vehicle Type": { options: CAB_TYPES, initial: [] },
  },
  selects: {},
  ranges: { fare: { min: 0, max: 100, prefix: "$" } },
  tags: { options: [], initial: [] },
};
