import test from "node:test";
import assert from "node:assert/strict";
import { createRequireFirebase } from "../src/auth/verifyFirebase.js";

function responseMock() {
  return { statusCode: 200, body: null, status(n){this.statusCode=n;return this;},json(x){this.body=x;return this;} };
}
test("rejects missing auth and invalid bearer token", async () => {
  const middleware = createRequireFirebase(async () => { throw Error("bad"); });
  const missing = responseMock();
  await middleware({ get: () => "" }, missing, () => {});
  assert.equal(missing.statusCode, 401);
  const bad = responseMock();
  await middleware({ get: () => "Bearer bad" }, bad, () => {});
  assert.equal(bad.statusCode, 401);
});
test("authorizes valid uid without trusting client sender fields", async () => {
  const middleware = createRequireFirebase(async () => ({ uid: "trusted", name: "Verified" }));
  const req = { get: () => "Bearer ok", body: { senderUid: "imposter" } };
  let called = false;
  await middleware(req, responseMock(), () => { called = true; });
  assert.equal(called, true);
  assert.equal(req.authUser.uid, "trusted");
});
