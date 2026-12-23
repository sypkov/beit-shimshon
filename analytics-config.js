/* Public client configuration. Only the server determines administrator access. */
window.BeitAnalytics = Object.freeze({
  url: 'https://kpfglyxuhmpqsfuuahth.supabase.co',
  key: 'sb_publishable_QGzCX1BguzHoUZlpuUzuLw_XJ2qp3dv',
  async request(path, body, token, keepalive = false) {
    const headers = { apikey: this.key, 'Content-Type': 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    const res = await fetch(this.url + path, { method: 'POST', headers, body: JSON.stringify(body), keepalive, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
    if (!res.ok) {
      const error = new Error('HTTP ' + res.status);
      error.status = res.status;
      throw error;
    }
    const raw = await res.text();
    return raw ? JSON.parse(raw) : null;
  },
  rpc(name, body, token, keepalive = false) {
    return this.request('/rest/v1/rpc/beit_analytics_' + name, body, token, keepalive);
  }
});
