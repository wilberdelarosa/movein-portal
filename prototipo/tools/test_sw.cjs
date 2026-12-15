// Pruebas aisladas de las reglas de caché del service worker.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function worker(response = new Response('ok')) {
  const handlers = {}, deleted = [], writes = [];
  const store = { match: async () => undefined, put: async (req) => writes.push(req.url) };
  const context = {
    URL, Response, location: { origin: 'https://example.test' },
    self: { addEventListener: (type, fn) => { handlers[type] = fn; }, clients: { claim: async () => {} } },
    caches: { keys: async () => ['movein-old', 'another-app'], delete: async key => deleted.push(key), open: async () => store },
    fetch: async () => response,
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8'), context);
  return { handlers, deleted, writes };
}

test('la activación conserva cachés de otras aplicaciones', async () => {
  const { handlers, deleted } = worker(); let done;
  handlers.activate({ waitUntil: promise => { done = promise; } });
  await done;
  assert.deepEqual(deleted, ['movein-old']);
});

test('las peticiones a API no se interceptan ni se guardan', () => {
  const { handlers, writes } = worker(); let intercepted = false;
  handlers.fetch({ request: { method: 'GET', url: 'https://example.test/move-in/api/leads', mode: 'cors' }, respondWith: () => { intercepted = true; } });
  assert.equal(intercepted, false);
  assert.equal(writes.length, 0);
});

test('las respuestas privadas no se guardan', async () => {
  const { handlers, writes } = worker(new Response('privado', { headers: { 'Cache-Control': 'private, no-store' } }));
  let result;
  handlers.fetch({ request: { method: 'GET', url: 'https://example.test/perfil', mode: 'navigate' }, respondWith: p => { result = p; } });
  assert.equal(await (await result).text(), 'privado');
  assert.equal(writes.length, 0);
});

test('un recurso no disponible no recibe una página HTML sin conexión', async () => {
  let result;
  const handlers2 = {}, cache = { match: async () => undefined };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8'), {
    URL, Response, location: { origin: 'https://example.test' },
    self: { addEventListener: (type, fn) => { handlers2[type] = fn; } },
    caches: { open: async () => cache }, fetch: async () => { throw new Error('offline'); },
  });
  handlers2.fetch({ request: { method: 'GET', url: 'https://example.test/assets/missing.css', mode: 'no-cors' }, respondWith: p => { result = p; } });
  assert.equal((await result).type, 'error');
});
