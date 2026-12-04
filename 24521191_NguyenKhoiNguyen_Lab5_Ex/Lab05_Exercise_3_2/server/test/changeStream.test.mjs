import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { startMessageChangeStream } from "../src/realtime/changeStream.js";

class FakeStream extends EventEmitter { async close() { this.closed = true; } }
test("publishes insert with stable _id and closes on stop", async () => {
  const stream = new FakeStream();
  const outputs = [];
  const watcher = startMessageChangeStream({
    watch: (pipeline) => { assert.equal(pipeline[0].$match.operationType, "insert"); return stream; },
    publish: async (...args) => outputs.push(args),
  });
  const published = new Promise((resolve) => watcher.events.once("published", resolve));
  stream.emit("change", { operationType: "insert", fullDocument: {
    _id: "id-1", roomId: "review", senderName: "A", senderUid: "uid", text: "Hello",
    createdAt: new Date("2026-12-04T00:00:00Z"),
  }});
  await published;
  assert.deepEqual(outputs[0].slice(0, 2), ["room-review", "chat-message"]);
  assert.equal(outputs[0][2]._id, "id-1");
  watcher.stop();
  assert.equal(stream.closed, true);
});
test("error schedules one retry and teardown cancels it", () => {
  let scheduled = 0, cancelled = 0;
  const stream = new FakeStream();
  const watcher = startMessageChangeStream({
    watch: () => stream, publish: async () => {},
    scheduler: () => { scheduled++; return 1; }, clearScheduled: () => { cancelled++; },
  });
  stream.emit("error", new Error("network failure"));
  assert.equal(scheduled, 1);
  watcher.stop();
  assert.equal(cancelled, 1);
});
