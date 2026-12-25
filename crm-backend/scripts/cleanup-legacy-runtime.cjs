#!/usr/bin/env node
/**
 * Removes only the explicitly retired Woo/Plugin runtime files from a deployed
 * backend checkout. Run with a production path; use --apply to perform deletes.
 *
 *   node scripts/cleanup-legacy-runtime.cjs /srv/foundrycrm/backend --apply
 */
const fs = require('fs');
const path = require('path');

const target = process.argv[2];
const apply = process.argv.includes('--apply');
if (!target) {
  console.error('Usage: node scripts/cleanup-legacy-runtime.cjs <backend-path> [--apply]');
  process.exit(1);
}

const root = path.resolve(target);
if (root === path.parse(root).root || !fs.existsSync(path.join(root, 'package.json'))) {
  console.error(`Refusing unsafe target: ${root}`);
  process.exit(1);
}

const retired = [
  'src/plugin', 'src/sync', 'src/products', 'src/worker.ts',
  'src/auth/guards/site-auth.guard.ts', 'src/security/guards/signature.guard.ts',
  'src/customers/entities/order.entity.ts',
  'src/club-analytics/order-line-items.service.ts',
  'src/club-analytics/entities/order-line-item.entity.ts',
  'src/club-analytics/entities/abandoned-cart.entity.ts',
  'src/club-analytics/entities/campaign-grant.entity.ts',
  'src/club-analytics/entities/site-session.entity.ts',
  'scripts/run-sync-worker.cjs', 'scripts/sync-load-harness.ts',
  'scripts/seed-wp-realistic.ts', 'scripts/club-load-test.ts',
  '.env.production.worker',
  'src/auth/guards', 'src/security/guards',
];

for (const relativePath of retired) {
  const item = path.resolve(root, relativePath);
  if (!item.startsWith(root + path.sep)) throw new Error(`Invalid path: ${relativePath}`);
  if (!fs.existsSync(item)) continue;
  console.log(`${apply ? 'Removing' : 'Would remove'} ${relativePath}`);
  if (apply) fs.rmSync(item, { recursive: true, force: true });
}

console.log(apply ? 'Legacy runtime cleanup complete.' : 'Dry run complete. Re-run with --apply to delete.');
