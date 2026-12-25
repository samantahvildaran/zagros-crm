/**
 * PM2 app for FoundryCRM backend.
 *
 * First time:
 *   npm run build
 *   pm2 start ecosystem.config.cjs
 *   pm2 save
 *
 * Later deploys:
 *   bash scripts/pm2-deploy.sh
 *
 */
module.exports = {
  apps: [
    {
      name: 'foundrycrm-backend',
      cwd: __dirname,
      script: 'dist/main.js',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_memory_restart: '512M',
      env: { NODE_ENV: 'production' },
    },
  ],
};
