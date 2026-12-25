export interface Role {
  name: string;
  icon: string;
  chip: string;
  badge: string;
  users: number;
  perms: number;
  permList: string;
  edited: string;
}

export const roles: Role[] = [
  {
    name: "Finance Manager",
    icon: "icon-user-cog",
    chip: "is-primary",
    badge: "System",
    users: 4,
    perms: 9,
    permList: "Approve Invoices, Manage Billing, Export Data",
    edited: "Edited 6d ago",
  },
  {
    name: "Product Admin",
    icon: "icon-user-cog",
    chip: "is-info",
    badge: "System",
    users: 12,
    perms: 14,
    permList: "Manage Products, Deploy Code, View Reports",
    edited: "Edited 2d ago",
  },
  {
    name: "Sales Director",
    icon: "icon-user-cog",
    chip: "is-accent",
    badge: "Custom",
    users: 7,
    perms: 11,
    permList: "Manage Deals, View Reports, Export Data",
    edited: "Edited 1w ago",
  },
  {
    name: "HR Business Partner",
    icon: "icon-user-cog",
    chip: "is-warning",
    badge: "Custom",
    users: 5,
    perms: 8,
    permList: "Manage Users, Manage Payroll",
    edited: "Edited 4d ago",
  },
  {
    name: "Support Lead",
    icon: "icon-user-cog",
    chip: "is-success",
    badge: "Custom",
    users: 9,
    perms: 7,
    permList: "Manage Support Tickets, View Reports",
    edited: "Edited 3d ago",
  },
  {
    name: "Engineering Manager",
    icon: "icon-user-cog",
    chip: "is-danger",
    badge: "Custom",
    users: 6,
    perms: 13,
    permList: "Deploy Code, Manage Products, Export Data",
    edited: "Edited 5d ago",
  },
  {
    name: "Marketing Ops",
    icon: "icon-user-cog",
    chip: "is-primary",
    badge: "Custom",
    users: 4,
    perms: 6,
    permList: "Edit Campaigns, View Reports",
    edited: "Edited 2w ago",
  },
  {
    name: "Viewer (Read-only)",
    icon: "icon-eye",
    chip: "",
    badge: "System",
    users: 39,
    perms: 1,
    permList: "View Reports only",
    edited: "Edited 3mo ago",
  },
  {
    name: "Warehouse Supervisor",
    icon: "icon-user-cog",
    chip: "is-info",
    badge: "Custom",
    users: 8,
    perms: 5,
    permList: "Manage Inventory, Approve Transfers",
    edited: "Edited 8d ago",
  },
];
