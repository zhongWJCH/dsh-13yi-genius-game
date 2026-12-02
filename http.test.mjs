import test from 'node:test';
import assert from 'node:assert/strict';
import { createResource, registerRoutes } from './index.js';
const owner = { principal: { kind: 'owner' } };
const resource = createResource({ dispatch: async (op,args) => ({op,args}) });
test('private state requires an admitted owner peer', async () => {
 assert.equal((await resource(new Request('http://localhost/api/cn-market/state'))).status,403);
 assert.equal((await resource(new Request('http://localhost/api/cn-market/state'),owner)).status,200);
});
test('write requires same origin and explicit page marker', async () => {
 const request = extra => new Request('http://localhost/api/cn-market/watch',{method:'POST',headers:{'content-type':'application/json',...extra},body:'{"action":"remove","id":"sh600000"}'});
 assert.equal((await resource(request({}),owner)).status,403);
 assert.equal((await resource(request({'x-cn-market':'1',origin:'http://evil.test'}),owner)).status,403);
 const response = await resource(request({'x-cn-market':'1',origin:'http://localhost'}),owner);
 assert.equal(response.status,200); assert.equal((await response.json()).value.op,'watch');
});
test('wrong methods, oversized documents and unknown endpoints reject', async () => {
 assert.equal((await resource(new Request('http://localhost/api/cn-market/state',{method:'POST'}),owner)).status,405);
 assert.equal((await resource(new Request('http://localhost/api/cn-market/missing'),owner)).status,404);
 const req = new Request('http://localhost/api/cn-market/strategy',{method:'POST',headers:{'content-type':'application/json','x-cn-market':'1'},body:JSON.stringify({content:'x'.repeat(270000)})});
 const res = await resource(req,owner); assert.equal(res.status,400); assert.match((await res.json()).error,/256KiB/);
});
test('registers exact authenticated Connection paths for all reads and writes', async () => {
 const routes = new Map();
 const connection = { browserPeer: owner, fetch: { register(route) {
  assert.equal(route.path.endsWith('/'), false);
  assert.equal(route.requestBody, route.methods[0] === 'GET' ? 'buffered' : 'streaming');
  routes.set(route.path, route); return async () => { routes.delete(route.path); };
 } } };
 const calls = [];
 const dispose = registerRoutes(connection, { dispatch: async (op,args) => { calls.push([op,args]); return op === 'models' ? [{provider:'dsh',model:'configured'}] : {watchlist:[], strategies:[]}; } });
 assert.equal(routes.size, 9);
 for (const op of ['state','models','search','quotes','history']) assert.deepEqual(routes.get('/api/cn-market/'+op).methods,['GET']);
 for (const op of ['watch','strategy','settings','analyze']) assert.deepEqual(routes.get('/api/cn-market/'+op).methods,['POST']);
 for (const op of ['state','models']) {
  const response = await routes.get('/api/cn-market/'+op).fetch(new Request('http://dsh.internal/api/cn-market/'+op));
  assert.equal(response.status,200); assert.equal((await response.json()).ok,true);
 }
 const response = await routes.get('/api/cn-market/settings').fetch(new Request('http://dsh.internal/api/cn-market/settings',{
  method:'POST',headers:{host:'127.0.0.1:53085', origin:'http://127.0.0.1:53085','content-type':'application/json','x-cn-market':'1'},body:JSON.stringify({model:{provider:'dsh',model:'configured'}})
 }));
 assert.equal(response.status,200); assert.deepEqual(calls.at(-1),['settings',{model:{provider:'dsh',model:'configured'}}]);
 await dispose(); assert.equal(routes.size,0);
});
