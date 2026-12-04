import test from "node:test";
import assert from "node:assert/strict";
import { validateAgentMessage, executeWithConsent } from "../src/agent/validateAgentMessage.js";

test("rejects unsupported room and oversized text", () => {
  assert.equal(validateAgentMessage({ roomId: "admin", message: "hi" }).ok, false);
  assert.equal(validateAgentMessage({ roomId: "community", message: "x".repeat(1001) }).ok, false);
});
test("no server post before human explicit approval", async () => {
  let posts = 0;
  const params = { roomId: "community", message: "Human approved post" };
  const reject = await executeWithConsent(params, { approve: async () => false, post: async () => { posts++; } });
  assert.equal(posts, 0); assert.ok(reject.error);
  const accept = await executeWithConsent(params, { approve: async () => true,
    post: async (p) => { posts++; return p.message; } });
  assert.equal(accept, "Human approved post"); assert.equal(posts, 1);
});
test("no post when approval service is unavailable", async () => {
  let posts = 0;
  const result = await executeWithConsent({ roomId: "review", message: "hi" },
    { post: async () => { posts++; } });
  assert.equal(posts, 0); assert.ok(result.error);
});
test("cancellation after consent blocks request", async () => {
  const controller = new AbortController(); let posts = 0;
  await assert.rejects(executeWithConsent({ roomId: "review", message: "hello" }, {
    signal: controller.signal,
    approve: async () => { controller.abort(); return true; },
    post: async () => { posts++; },
  }), { name: "AbortError" });
  assert.equal(posts, 0);
});
