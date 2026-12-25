export type BedTone = "danger" | "success" | "warning" | "neutral";

export interface BedDetail {
  id: string;
  tone: BedTone;
  icon: string;
  statusLabel: string;
  // Short line shown on the ward map tile itself.
  tileMeta: string;
  tileTruncate?: boolean;
  // Room line shown in the bed detail popup.
  room: string;
  patient?: string;
  mrn?: string;
  note: string;
  since: string;
}

export const BED_TONE_CLASSES: Record<BedTone, { tile: string; text: string }> = {
  danger: {
    tile: "u-background-color-danger-50_border-1px-solid-color-danger-200",
    text: "u-color-color-danger-600",
  },
  success: {
    tile: "u-background-color-success-50_border-1px-solid-color-success-2",
    text: "u-color-color-success-600",
  },
  warning: {
    tile: "u-background-color-warning-50_border-1px-solid-color-warning-2",
    text: "u-color-color-warning-600",
  },
  neutral: {
    tile: "u-background-surface-sunken_border-1px-solid-border-subtle",
    text: "u-color-text-tertiary",
  },
};

export const BEDS: Record<string, BedDetail> = {
  "301-A": {
    id: "301-A",
    tone: "danger",
    icon: "icon-bed",
    statusLabel: "Occupied",
    tileMeta: "K. Ferro · 54M",
    tileTruncate: true,
    room: "Room 301 · Double",
    patient: "K. Ferro · 54M",
    mrn: "MRN-8821",
    note: "Chest pain · STEMI suspected",
    since: "Admitted Jul 24, 9:12 AM",
  },
  "301-B": {
    id: "301-B",
    tone: "danger",
    icon: "icon-bed",
    statusLabel: "Occupied",
    tileMeta: "R. Danso · 8M",
    tileTruncate: true,
    room: "Room 301 · Double",
    patient: "R. Danso · 8M",
    mrn: "MRN-8834",
    note: "Severe allergic reaction",
    since: "Admitted Jul 25, 6:40 PM",
  },
  "302-A": {
    id: "302-A",
    tone: "success",
    icon: "icon-bed",
    statusLabel: "Available",
    tileMeta: "Ready since 9:10 AM",
    room: "Room 302 · Double",
    note: "Cleaned and ready for next admission",
    since: "Ready since 9:10 AM",
  },
  "302-B": {
    id: "302-B",
    tone: "warning",
    icon: "icon-spray-can",
    statusLabel: "Cleaning",
    tileMeta: "ETA 15 min",
    room: "Room 302 · Double",
    note: "Housekeeping in progress",
    since: "ETA 15 min",
  },
  "303": {
    id: "303",
    tone: "danger",
    icon: "icon-bed",
    statusLabel: "Occupied",
    tileMeta: "T. Wexler · 32F · Post-op",
    room: "Room 303 · Single",
    patient: "T. Wexler · 32F",
    mrn: "MRN-8790",
    note: "Post-op recovery · compound fracture",
    since: "Admitted Jul 25, 11:05 AM",
  },
  "304-A": {
    id: "304-A",
    tone: "neutral",
    icon: "icon-wrench",
    statusLabel: "Maintenance",
    tileMeta: "Bed motor · ticket #482",
    room: "Room 304 · Double",
    note: "Bed motor fault · ticket #482",
    since: "Reported Jul 24, 3:30 PM",
  },
  "304-B": {
    id: "304-B",
    tone: "success",
    icon: "icon-bed",
    statusLabel: "Available",
    tileMeta: "Ready since 7:45 AM",
    room: "Room 304 · Double",
    note: "Cleaned and ready for next admission",
    since: "Ready since 7:45 AM",
  },
  "305-A": {
    id: "305-A",
    tone: "danger",
    icon: "icon-bed",
    statusLabel: "Occupied",
    tileMeta: "N. Osei · 67M",
    tileTruncate: true,
    room: "Room 305 · Double",
    patient: "N. Osei · 67M",
    mrn: "MRN-8865",
    note: "Acute abdominal pain",
    since: "Admitted Jul 25, 2:20 PM",
  },
  "305-B": {
    id: "305-B",
    tone: "warning",
    icon: "icon-spray-can",
    statusLabel: "Cleaning",
    tileMeta: "ETA 8 min",
    room: "Room 305 · Double",
    note: "Housekeeping in progress",
    since: "ETA 8 min",
  },
  "306": {
    id: "306",
    tone: "danger",
    icon: "icon-bed",
    statusLabel: "Occupied",
    tileMeta: "M. Quist · 45F · Isolation",
    room: "Room 306 · Single",
    patient: "M. Quist · 45F",
    mrn: "MRN-8901",
    note: "Isolation precautions",
    since: "Admitted Jul 23, 8:15 AM",
  },
};

export interface WardRoom {
  number: string;
  badgeLabel: string;
  badgeClass: "badge-danger" | "badge-warning" | "badge-info";
  bedIds: string[];
}

export const WARD_ROOMS: WardRoom[] = [
  { number: "301", badgeLabel: "Double · Full", badgeClass: "badge-danger", bedIds: ["301-A", "301-B"] },
  { number: "302", badgeLabel: "Double · Turnover", badgeClass: "badge-warning", bedIds: ["302-A", "302-B"] },
  { number: "303", badgeLabel: "Single · Full", badgeClass: "badge-danger", bedIds: ["303"] },
  { number: "304", badgeLabel: "Double · Partial", badgeClass: "badge-info", bedIds: ["304-A", "304-B"] },
  { number: "305", badgeLabel: "Double · Turnover", badgeClass: "badge-warning", bedIds: ["305-A", "305-B"] },
  { number: "306", badgeLabel: "Single · Full", badgeClass: "badge-danger", bedIds: ["306"] },
];

export const FLOOR_OPTIONS = [
  "3rd Floor · Cardiology Ward",
  "2nd Floor · Pediatrics Ward",
  "4th Floor · ICU",
  "1st Floor · General Ward",
];
