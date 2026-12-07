/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Development only: the API root including /api/v1, set in `.env.local` to
   * develop against a deployed server. A deployed build reads the address at
   * run time from /runtime-config.json (worker.js).
   */
  readonly VITE_API_URL?: string;
}
