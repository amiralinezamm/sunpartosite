import dashboardHtml from './dashboard.html';
import { handleLogin, isAuthed, logoutResponse } from './auth';
import { cleanup, handleCollect } from './collect';
import { handleAdminApi } from './reports';
import { Env, json } from './shared';

const CANONICAL_HOST = 'sunparto.ir';

// http:// and www. both answer with one permanent redirect to https://sunparto.ir
function canonicalRedirect(url: URL): Response | null {
  const isWww = url.hostname === `www.${CANONICAL_HOST}`;
  const isPlainHttp = url.hostname === CANONICAL_HOST && url.protocol === 'http:';
  if (!isWww && !isPlainHttp) return null;
  return Response.redirect(`https://${CANONICAL_HOST}${url.pathname}${url.search}`, 301);
}

function dashboard() {
  const nonce = crypto.randomUUID().replace(/-/g, '');
  return new Response(dashboardHtml.replaceAll('__NONCE__', nonce), {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow',
      'referrer-policy': 'no-referrer',
      'x-content-type-options': 'nosniff',
      'content-security-policy': [
        `default-src 'self'`,
        `script-src 'nonce-${nonce}'`,
        `style-src 'self' 'unsafe-inline'`,
        `img-src 'self' data:`,
        `frame-src 'self'`,
        `frame-ancestors 'none'`,
        `base-uri 'none'`,
        `form-action 'none'`,
      ].join('; '),
    },
  });
}

export default {
  async fetch(request, env, _ctx): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    const redirect = canonicalRedirect(url);
    if (redirect) return redirect;

    if (pathname === '/api/t') return handleCollect(request, env, url);
    if (pathname === '/admin' || pathname === '/admin/') return dashboard();
    if (pathname === '/api/admin/login') return handleLogin(request, env);

    if (pathname.startsWith('/api/admin/')) {
      if (!(await isAuthed(request, env))) {
        return json({ error: env.ADMIN_PASSWORD ? 'unauthorized' : 'not_configured' }, 401);
      }
      const path = pathname.slice('/api/admin/'.length);
      if (path === 'logout') return request.method === 'POST' ? logoutResponse() : json({ error: 'method' }, 405);
      if (path === 'me') return json({ ok: true });
      return handleAdminApi(path, url, env);
    }

    if (pathname.startsWith('/api/') || pathname.startsWith('/admin/')) return json({ error: 'not_found' }, 404);
    const response = await env.ASSETS.fetch(request);
    // public/_headers marks /assets/* as immutable, including the 404 for a missing file. A page opened
    // in the middle of a deploy could then remember that 404 for a year, so errors are never cached.
    if (response.status >= 400 && pathname.startsWith('/assets/')) {
      const uncached = new Response(response.body, response);
      uncached.headers.set('cache-control', 'no-store');
      return uncached;
    }
    return response;
  },

  async scheduled(_event, env, _ctx) {
    await cleanup(env);
  },
} satisfies ExportedHandler<Env>;
