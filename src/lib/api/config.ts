/**
 * Where requests go in development: the Vite server proxies /api to
 * clinic-api on this machine (vite.config.ts), or VITE_API_URL in .env.local
 * points at another server. A deployed build reads the address at run time
 * instead (runtimeConfig.ts).
 */
export const DEV_API_BASE_URL: string =
  import.meta.env.VITE_API_URL ?? '/api/v1';

/** Answered by the Cloudflare Worker (worker.js) with the API's address. */
export const RUNTIME_CONFIG_PATH = '/runtime-config.json';

/** Give up on a request after this long; the user sees a retry message. */
export const REQUEST_TIMEOUT_MS = 15_000;

export const Header = {
  Authorization: 'Authorization',
  PracticeId: 'X-Practice-Id',
  LocationId: 'X-Location-Id',
} as const;
