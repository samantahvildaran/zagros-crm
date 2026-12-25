export const ADMIN_PERMISSION_KEYS = [
  'dashboard.view',
  'broadcast.send',
  'sales.quotes',
  'sales.reservations',

  'customers.list',
  'customers.credits',
  'customers.create',
  'customers.types',
  'customers.purchase-powers',
  'customers.industries',
  'customers.credit-parameters',

  'products.factories',
  'products.categories',
  'products.warehouses',
  'products.inventory',
  'products.inventory.announce',
  'products.brands',
  'products.specifications',
  'products.create',
  'products.prices',

  'employees.manage',
  'employees.teams',
  'employees.create',
  'employees.permissions',
  'employees.commissions',

  'sales.leads.manage',
  'sales.leads.sources',
  'sales.leads.statuses',
  'sales.stages',
  'sales.product-requests',
  'sales.targets',

  'activities.calendar',
  'activities.types',
  'activities.statuses',

  'campaigns.manage',
  'campaigns.types',
  'campaigns.statuses',
  'campaigns.target-audiences',

  'operations.shipping-companies',
  'operations.shipments',

  'finance.reports',
  'settings.manage',
] as const;

export type AdminPermissionKey = (typeof ADMIN_PERMISSION_KEYS)[number];

const ADMIN_PERMISSION_SET = new Set<string>(ADMIN_PERMISSION_KEYS);

const LEGACY_PERMISSION_MAP: Record<string, AdminPermissionKey[]> = {
  dashboard: ['dashboard.view'],
  marketing: ['broadcast.send'],

  customers: [
    'customers.list',
    'customers.credits',
    'customers.create',
    'customers.types',
    'customers.purchase-powers',
    'customers.industries',
    'customers.credit-parameters',
  ],

  products: [
    'products.factories',
    'products.categories',
    'products.warehouses',
    'products.inventory',
    'products.inventory.announce',
    'products.brands',
    'products.specifications',
    'products.create',
    'products.prices',
  ],

  employees: [
    'employees.manage',
    'employees.teams',
    'employees.create',
    'employees.permissions',
    'employees.commissions',
  ],

  definitions: [
    'sales.quotes',
    'sales.reservations',
    'sales.leads.manage',
    'sales.leads.sources',
    'sales.leads.statuses',
    'sales.stages',
    'sales.product-requests',
    'sales.targets',
    'activities.calendar',
    'activities.types',
    'activities.statuses',
    'campaigns.manage',
    'campaigns.types',
    'campaigns.statuses',
    'campaigns.target-audiences',
    'operations.shipping-companies',
    'operations.shipments',
  ],

  finance: ['finance.reports'],
  settings: ['settings.manage'],
};

export function expandAdminPermissions(values: unknown): AdminPermissionKey[] {
  if (!Array.isArray(values)) return [];

  const result = new Set<AdminPermissionKey>();

  for (const raw of values) {
    if (typeof raw !== 'string') continue;

    if (ADMIN_PERMISSION_SET.has(raw)) {
      result.add(raw as AdminPermissionKey);
      continue;
    }

    const legacy = LEGACY_PERMISSION_MAP[raw];
    if (legacy) {
      for (const permission of legacy) result.add(permission);
    }
  }

  return ADMIN_PERMISSION_KEYS.filter((permission) => result.has(permission));
}

export function hasAdminPermission(
  values: unknown,
  permission: AdminPermissionKey,
) {
  return expandAdminPermissions(values).includes(permission);
}
