import { z } from 'zod';

import { ClientErrorCode } from '@/constants/errorCodes';

import type { ApiError } from './apiError';
import {
  DEV_API_BASE_URL,
  REQUEST_TIMEOUT_MS,
  RUNTIME_CONFIG_PATH,
} from './config';

/** What the Worker answers at RUNTIME_CONFIG_PATH: the API's address only. */
const runtimeConfigSchema = z.object({
  apiBaseUrl: z.url({ protocol: /^https?$/ }),
});

/** The Worker's own reason, when PUBLIC_API_BASE_URL isn't set. */
const workerRefusalSchema = z.object({ error: z.string() });

const TRAILING_SLASHES = /\/+$/;

export type LoadedApiBaseUrl =
  { url: string; error?: never } | { url?: never; error: ApiError };

/** Known at once in development; in a deployed build, after the first load. */
let apiBase: string | null = import.meta.env.DEV ? DEV_API_BASE_URL : null;

/** Shared by every request that starts while the address is loading. */
let loading: Promise<LoadedApiBaseUrl> | null = null;

function refused(reason: string, status: number): LoadedApiBaseUrl {
  // For whoever runs the site: the user sees RUNTIME_CONFIG_INVALID's copy.
  console.error(`${RUNTIME_CONFIG_PATH}: ${reason}`);
  return {
    error: {
      code: ClientErrorCode.RUNTIME_CONFIG_INVALID,
      message: reason,
      status,
    },
  };
}

async function readRuntimeConfig(): Promise<LoadedApiBaseUrl> {
  let response: Response;
  try {
    response = await fetch(RUNTIME_CONFIG_PATH, {
      cache: 'no-store',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    const isTimeout =
      error instanceof DOMException && error.name === 'TimeoutError';
    const code = isTimeout
      ? ClientErrorCode.TIMEOUT
      : ClientErrorCode.NETWORK_ERROR;
    return { error: { code, message: '', status: 0 } };
  }

  const body: unknown = await response.json().catch(() => null);
  const config = runtimeConfigSchema.safeParse(body);
  if (response.ok && config.success) {
    return { url: config.data.apiBaseUrl.replace(TRAILING_SLASHES, '') };
  }
  const workerRefusal = workerRefusalSchema.safeParse(body);
  if (workerRefusal.success) {
    return refused(workerRefusal.data.error, response.status);
  }
  return refused(
    response.ok
      ? 'the answer has no apiBaseUrl that is an http(s) address'
      : `answered HTTP ${response.status}`,
    response.status,
  );
}

/**
 * The API's address, loaded once before the first request and kept for the
 * rest. A failed load is not kept: the next request tries again.
 */
export function loadApiBaseUrl(): Promise<LoadedApiBaseUrl> {
  if (apiBase !== null) return Promise.resolve({ url: apiBase });
  loading ??= readRuntimeConfig().then((result) => {
    loading = null;
    if (result.url !== undefined) apiBase = result.url;
    return result;
  });
  return loading;
}

/**
 * The API's address once it has loaded. Anything that only exists after an
 * API answer (a session, a prescription) may read it.
 */
export function apiBaseUrl(): string {
  if (apiBase === null) {
    throw new Error(`The API address is read before ${RUNTIME_CONFIG_PATH}`);
  }
  return apiBase;
}
