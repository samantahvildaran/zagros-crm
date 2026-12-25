export interface CardRequest {
  id: string;
  avatarSrc: string;
  avatarAlt: string;
  title: string;
  subtitle: string;
  status: "pending" | "approved";
}

export const CARD_REQUESTS: CardRequest[] = [
  {
    id: "req-sofia-reyes",
    avatarSrc: "assets/img/avatar/avatar-25.jpg",
    avatarAlt: "Sofia Reyes profile photo",
    title: "Sofia Reyes requested a corporate card",
    subtitle: "Requested Jul 20, 2026 · $3,000/mo limit · HR expenses",
    status: "pending",
  },
  {
    id: "req-ahmed-hassan",
    avatarSrc: "assets/img/avatar/avatar-08.jpg",
    avatarAlt: "Ahmed Hassan profile photo",
    title: "Ahmed Hassan · card issued",
    subtitle: "Approved Jul 15, 2026 · Ready for pickup",
    status: "approved",
  },
];
