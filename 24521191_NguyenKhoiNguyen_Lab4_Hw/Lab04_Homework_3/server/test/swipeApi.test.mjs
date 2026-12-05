import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
const sessionId = 'a5c912e8-2728-4e13-b8a1-348dec81454d';
function makeStore() {
  const profiles = [{id:'p01',name:'Test One'}, {id:'p02',name:'Test Two'}];
  const items = [];
  return {
    async listProfiles() { return profiles; },
    async listSwipes(id) { return items.filter(x=>x.sessionId===id); },
    async addSwipe(input) {
      if (profiles[items.length]?.id!==input.profileId) throw Object.assign(new Error('Incorrect queue item'),{status:409});
      const obj = { _id:`swipe-${items.length+1}`, ...input, action:input.direction==='left'?'PASS':'LIKE' };
      items.push(obj); return obj;
    },
    async undoLastSwipe(id, key) {
      const last=items.at(-1);
      if(!last) throw Object.assign(new Error('Not found'),{status:404});
      if(last._id!==id||last.sessionId!==key) throw Object.assign(new Error('Must undo newest'),{status:409});
      return items.pop();
    },
  };
}
async function start() {
  const server = createApp(makeStore()).listen(0,'127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  return {base, close:()=>new Promise(resolve=>server.close(resolve))};
}

test('GET profiles and empty swipe history', async () => {
  const app = await start();
  try {
    const profiles=await (await fetch(app.base+'/api/profiles')).json();
    const history=await (await fetch(`${app.base}/api/swipes?sessionId=${sessionId}`)).json();
    assert.equal(profiles.length,2);assert.equal(history.length,0);
  } finally {await app.close();}
});
test('POST stores action and DELETE LIFO undoes it', async () => {
  const app=await start();
  try {
    const saved=await fetch(app.base+'/api/swipe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId,profileId:'p01',direction:'right'})});
    assert.equal(saved.status,201);
    const item=await saved.json();assert.equal(item.action,'LIKE');
    const removed=await fetch(`${app.base}/api/swipes/${item._id}?sessionId=${sessionId}`,{method:'DELETE'});
    assert.equal(removed.status,200);
    const history=await (await fetch(`${app.base}/api/swipes?sessionId=${sessionId}`)).json();
    assert.equal(history.length,0);
  } finally{await app.close();}
});
test('invalid swipe rejected 400 and illegal queue progression rejected 409',async()=>{
  const app=await start();
  try {
    const bad=await fetch(app.base+'/api/swipe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId,profileId:'p01',direction:'down'})});
    assert.equal(bad.status,400);
    const outOfOrder=await fetch(app.base+'/api/swipe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId,profileId:'p02',direction:'right'})});
    assert.equal(outOfOrder.status,409);
  }finally{await app.close();}
});
