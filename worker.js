export default {
  fetch(request, env) {
    if (new URL(request.url).pathname !== '/runtime-config.json') {
      return env.ASSETS.fetch(request);
    }

    const headers = { 'Cache-Control': 'no-store' };
    const apiBaseUrl = env.PUBLIC_API_BASE_URL;
    if (!apiBaseUrl) {
      return Response.json(
        { error: 'PUBLIC_API_BASE_URL is not configured' },
        { status: 503, headers },
      );
    }

    return Response.json({ apiBaseUrl }, { headers });
  },
};
