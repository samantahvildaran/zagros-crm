#!/usr/bin/env node
/**
 * Build + (re)start the FoundryCRM API with PM2.
 *
 *   cd ~/apps/backend
 *   node scripts/pm2-deploy.cjs
 *   # or: npm run pm2:deploy
 */
const { spawnSync } = require('child_process');
const path = require('path');

const root = path.resolve(__dirname, '..');

function run(command, args, opts = {}) {
  console.log(`==> ${command} ${args.join(' ')}`);
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: false,
    env: process.env,
    ...opts,
  });
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

function pm2Has(name) {
  const result = spawnSync('pm2', ['describe', name], {
    cwd: root,
    stdio: 'ignore',
    shell: false,
  });
  return result.status === 0;
}

console.log('==> Building...');
run('npm', ['run', 'build']);

console.log('==> Applying database migrations...');
run('npm', ['run', 'migration:run']);

console.log('==> Starting / reloading PM2 apps...');
for (const app of ['foundrycrm-backend']) {
  if (pm2Has(app)) {
    run('pm2', [
      'reload',
      'ecosystem.config.cjs',
      '--only',
      app,
      '--update-env',
    ]);
  } else {
    run('pm2', ['start', 'ecosystem.config.cjs', '--only', app]);
  }
}

run('pm2', ['save']);
run('pm2', ['status']);
console.log('==> Done.');
