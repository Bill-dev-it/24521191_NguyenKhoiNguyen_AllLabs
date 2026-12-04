import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { createMessageRouter } from "../src/chat/messageRoutes.js";
import { createRequireFirebase } from "../src/auth/verifyFirebase.js";

const items=[];
const Message={
  async create(doc) { const saved={ ...doc, _id:`id-${items.length+1}`, createdAt:new Date("2026-12-04T00:00:00Z") };
    items.push(saved); return saved; },
  find({roomId}) { return { sort() { return {limit() { return {async lean(){return items.filter(x=>x.roomId===roomId);} };} };} }; },
};
function startServer() {
  const app=express(); app.use(express.json());
  app.use("/api/v2/chat",createMessageRouter({Message,requireFirebase:createRequireFirebase(async()=>({uid:"verified",name:"Alice"}))}));
  app.use((e,_req,res,_next)=>res.status(500).json({error:e.message}));
  return new Promise(resolve=>{const server=app.listen(0,"127.0.0.1",()=>resolve({server,base:`http://127.0.0.1:${server.address().port}`}));});
}
test("POST ignores spoofed sender; GET history authorized",async()=>{
  items.length=0; const {server,base}=await startServer();
  try {
    const r=await fetch(`${base}/api/v2/chat/community/messages`,{method:"POST",
      headers:{Authorization:"Bearer test", "Content-Type":"application/json"},
      body:JSON.stringify({text:"hello",senderUid:"attacker",role:"moderator"})});
    assert.equal(r.status,201); const saved=await r.json();
    assert.equal(saved.senderName,"Alice"); assert.equal(Object.hasOwn(saved,"senderUid"),false);
    assert.equal(items[0].senderUid,"verified"); assert.equal(items[0].role,"member");
    const history=await fetch(`${base}/api/v2/chat/community/messages`,{headers:{Authorization:"Bearer test"}});
    assert.equal(history.status,200); assert.equal((await history.json()).length,1);
    const noAuth=await fetch(`${base}/api/v2/chat/community/messages`);
    assert.equal(noAuth.status,401);
  } finally {await new Promise(resolve=>server.close(resolve));}
});
test("bad room and blank payload reject before DB write",async()=>{
  const {server,base}=await startServer(); const before=items.length;
  try{
    const options={method:"POST",headers:{Authorization:"Bearer test","Content-Type":"application/json"},body:JSON.stringify({text:"  "})};
    assert.equal((await fetch(`${base}/api/v2/chat/community/messages`,options)).status,400);
    assert.equal((await fetch(`${base}/api/v2/chat/admin/messages`,options)).status,400);
    assert.equal(items.length,before);
  }finally{await new Promise(resolve=>server.close(resolve));}
});
