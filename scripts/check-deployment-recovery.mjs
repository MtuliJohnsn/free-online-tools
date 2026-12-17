import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

// Use the same browser helper and Worker source as production without needing
// to invoke the Cloudflare runtime. The mocked asset binding covers SPA fallback.
const compile = path => ts.transpileModule(readFileSync(path, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
}).outputText;
const moduleUrl = source => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64');
const { isChunkLoadError, claimChunkReload } = await import(moduleUrl(compile('src/lib/deploymentRecovery.ts')));
const routeModule = moduleUrl(compile('src/generated/routeMeta.ts'));
const { default: worker } = await import(moduleUrl(compile('src/worker.ts')
  .replace(/from ['"]\.\/generated\/routeMeta['"]/, 'from ' + JSON.stringify(routeModule))));

const makeStorage = () => {
  const map = new Map();
  return { getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value) };
};
const error = new TypeError('Failed to fetch dynamically imported module: https://habari.uk/assets/example.js');
assert.equal(isChunkLoadError(error), true);
assert.equal(isChunkLoadError('Importing a module script failed.'), true);
assert.equal(isChunkLoadError('error loading dynamically imported module'), true);
assert.equal(isChunkLoadError('Unable to preload CSS for /assets/style.css'), true);
assert.equal(isChunkLoadError(new Error('Unexpected calculation error')), false);
const storage = makeStorage();
assert.equal(claimChunkReload(error, storage, false, 1000), false, 'Offline');
assert.equal(claimChunkReload(new Error('ordinary error'), storage, true, 1000), false);
assert.equal(claimChunkReload(error, storage, true, 1000), true, 'First request');
assert.equal(claimChunkReload(error, storage, true, 2000), false, 'No immediate loop');
assert.equal(claimChunkReload(error, storage, true, 120999), false, 'Cooldown');
assert.equal(claimChunkReload(error, storage, true, 121000), true, 'Later retry');
assert.equal(claimChunkReload(error, { getItem: () => null, setItem: () => { throw Error('Storage denied'); } }, true, 1000), false);
assert.equal(claimChunkReload(error, { getItem: () => null, setItem: () => {} }, true, 1000), false);

const request = (path, method = 'GET') => new Request('https://habari.uk' + path, { method });
const html = readFileSync('dist/ai-tools.html', 'utf8');
let assets = {
  fetch: async req => {
    const path = new URL(req.url).pathname;
    if (path === '/assets/real-12345678.js') {
      return new Response('export default 1;', { headers: { 'Content-Type': 'text/javascript', 'Cache-Control': 'public, max-age=31536000, immutable' } });
    }
    if (path === '/assets/rate-limited.js') return new Response('Rate limited', { status: 429 });
    if (path === '/assets/not-modified.js') return new Response(null, { status: 304 });
    if (path === '/assets/missing-87654321.js' || path === '/pdfjs/wasm/missing.wasm' || path === '/share/missing.png' || path === '/ads.txt' || path === '/ai-tools') {
      return new Response(req.method === 'HEAD' ? null : html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'ETag': 'stale' } });
    }
    return new Response('missing', { status: 404 });
  },
};
let response = await worker.fetch(request('/ai-tools'), { ASSETS: assets });
assert.equal(response.status, 200);
assert.equal(response.headers.get('cache-control'), 'no-store');
assert.equal(response.headers.get('etag'), null);
assert.equal(response.headers.get('x-content-type-options'),'nosniff');
assert.equal(response.headers.get('referrer-policy'),'strict-origin-when-cross-origin');
assert.match(await response.text(), /https:\/\/habari\.uk\/ai-tools/);
response = await worker.fetch(request('/ai-tools', 'HEAD'), { ASSETS: assets });
assert.equal(response.headers.get('cache-control'), 'no-store');
assert.equal(await response.text(), '');
response = await worker.fetch(request('/assets/real-12345678.js'), { ASSETS: assets });
assert.equal(response.status, 200);
assert.match(response.headers.get('cache-control'), /immutable/);
assert.equal(await response.text(), 'export default 1;');
response = await worker.fetch(request('/assets/missing-87654321.js'), { ASSETS: assets });
assert.equal(response.status, 404);
assert.equal(response.headers.get('cache-control'), 'no-store');
assert.match(response.headers.get('content-type'), /text\/plain/);
assert.equal(await response.text(), 'Asset unavailable');
response = await worker.fetch(request('/assets/missing-87654321.js', 'HEAD'), { ASSETS: assets });
assert.equal(response.status, 404);
assert.equal(await response.text(), '');
for(const path of ['/pdfjs/wasm/missing.wasm','/share/missing.png','/ads.txt']) {
 response=await worker.fetch(request(path),{ASSETS:assets});
 assert.equal(response.status,404,path);assert.match(response.headers.get('content-type'),/text\/plain/,path);assert.equal(response.headers.get('cache-control'),'no-store',path);
}
response = await worker.fetch(request('/assets/rate-limited.js'), { ASSETS: assets });
assert.equal(response.status, 429);
assert.equal(response.headers.get('cache-control'), 'no-store');
response = await worker.fetch(request('/assets/not-modified.js'), { ASSETS: assets });
assert.equal(response.status, 304);
console.log('Deployment recovery checks passed (retry guard, HTML freshness, missing assets and successful asset caching)');
