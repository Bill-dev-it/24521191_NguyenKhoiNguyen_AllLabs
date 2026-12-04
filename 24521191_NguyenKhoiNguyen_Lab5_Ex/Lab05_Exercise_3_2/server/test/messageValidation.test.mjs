import test from "node:test";
import assert from "node:assert/strict";
import { validateRoom, validateMessageInput, toPublicMessage } from "../src/chat/validateMessage.js";

test("rejects unknown rooms and empty messages", () => {
  assert.equal(validateRoom("admin"), false);
  assert.equal(validateRoom("review"), true);
  assert.equal(validateMessageInput({ text: "   " }).ok, false);
  assert.equal(validateMessageInput({ text: "x".repeat(1001) }).ok, false);
});
test("trims valid messages", () => {
  assert.deepEqual(validateMessageInput({ text: "  hello  " }), { ok: true, text: "hello" });
});
test("public message never exposes sender UID", () => {
  const result = toPublicMessage({
    _id: "aaa", roomId: "community", senderUid: "SECRET-UID", senderName: "Test",
    text: "Hi", role: "member", createdAt: "2026-12-04T00:00:00.000Z",
  });
  assert.equal(Object.hasOwn(result, "senderUid"), false);
  assert.equal(result._id, "aaa");
});
