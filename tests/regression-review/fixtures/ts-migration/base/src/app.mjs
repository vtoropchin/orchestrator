import { createServer } from 'node:http';
import { routes } from './generated/routes.gen.mjs';

export function createApp(deps) {
  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const route = routes.find((r) => r.method === req.method && r.path === url.pathname);
    if (!route) {
      res.writeHead(404).end();
      return;
    }
    const mod = await import(route.module);
    const result = await mod[route.handler]({ query: Object.fromEntries(url.searchParams) }, deps.repo);
    res.writeHead(result.status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(result.body));
  });
}
