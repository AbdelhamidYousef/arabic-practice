// Runs the database migrations during a Vercel production build, before the web build.
// Anywhere else (previews, local builds, CI) it does nothing and exits 0, so a preview deploy
// can never touch the production database.
//
// Uses DATABASE_URL_UNPOOLED (Neon's direct connection, which migrations need) and falls back to
// DATABASE_URL. The migrator reuses the API's own env validation, which would refuse a deployed
// "development" mode and demand runtime secrets; the build only needs a database URL, so the
// child process runs as a plain script (no VERCEL, NODE_ENV=development) with that one URL.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

if (process.env.VERCEL_ENV !== 'production') {
  console.log(`migrate-on-deploy: VERCEL_ENV is "${process.env.VERCEL_ENV ?? ''}", skipping`);
  process.exit(0);
}

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.error('migrate-on-deploy: neither DATABASE_URL_UNPOOLED nor DATABASE_URL is set');
  process.exit(1);
}

const { VERCEL: _vercel, ...rest } = process.env;
const cwd = fileURLToPath(new URL('..', import.meta.url));
const result = spawnSync('pnpm', ['exec', 'tsx', 'src/db/migrate.ts'], {
  cwd,
  stdio: 'inherit',
  env: { ...rest, NODE_ENV: 'development', DATABASE_URL: url },
});
process.exit(result.status ?? 1);
