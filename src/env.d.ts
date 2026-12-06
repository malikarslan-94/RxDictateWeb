/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The API root including /api/v1: a deployed build, or `.env.local` to develop against a server. */
  readonly VITE_API_URL?: string;
}
