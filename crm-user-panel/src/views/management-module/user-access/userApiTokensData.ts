export interface ApiToken {
  name: string;
  /** Badge shown after the name, e.g. an expiry warning. */
  note?: string;
  token: string;
  scope: string;
  lastUsed: string;
}

export const apiTokens: ApiToken[] = [
  {
    name: "Reporting Script",
    token: "sk_live_····4821",
    scope: "read:reports",
    lastUsed: "2 hours ago",
  },
  {
    name: "CI/CD Pipeline",
    token: "sk_live_····7734",
    scope: "read:write",
    lastUsed: "1 day ago",
  },
  {
    name: "Zapier Integration",
    note: "Expires in 5 days",
    token: "sk_live_····1092",
    scope: "read:orders",
    lastUsed: "3 days ago",
  },
];
