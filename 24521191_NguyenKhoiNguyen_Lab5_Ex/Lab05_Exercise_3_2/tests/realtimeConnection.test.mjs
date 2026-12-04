import test from "node:test";
import assert from "node:assert/strict";
import { connectRoom } from "../src/realtime/connectRoom.js";

function fakeTransport() {
  const calls = { created: 0, subscribed: [], unsubscribed: [], disconnected: 0, unbound: 0 };
  let handler;
  const factory = () => {
    calls.created++;
    return {
      connection: { bind: () => {}, unbind: () => { calls.unbound++; } },
      subscribe: (name) => {
        calls.subscribed.push(name);
        return {
          bind: (event, fn) => { assert.equal(event, "chat-message"); handler = fn; },
          unbind: () => { handler = null; calls.unbound++; },
        };
      },
      unsubscribe: (name) => calls.unsubscribed.push(name),
      disconnect: () => { calls.disconnected++; },
    };
  };
  return { factory, calls, emit: (message) => handler?.(message) };
}

test("subscribes once and does not reconnect for 20 messages", () => {
  const transport = fakeTransport();
  const received = [];
  const cleanup = connectRoom({ createClient: transport.factory, roomId: "community", onMessage: (msg) => received.push(msg) });
  for (let i = 0; i < 20; i++) transport.emit({ _id: String(i), text: "hello" });
  assert.equal(received.length, 20);
  assert.equal(transport.calls.created, 1);
  assert.deepEqual(transport.calls.subscribed, ["room-community"]);
  cleanup();
  assert.deepEqual(transport.calls.unsubscribed, ["room-community"]);
  assert.equal(transport.calls.disconnected, 1);
});

test("cleanup is idempotent and unsubscribes handlers", () => {
  const transport = fakeTransport();
  const received = [];
  const cleanup = connectRoom({ createClient: transport.factory, roomId: "review", onMessage: (data) => received.push(data) });
  cleanup();
  cleanup();
  transport.emit({ _id: "ignored", text: "discarded" });
  assert.equal(received.length, 0);
  assert.equal(transport.calls.disconnected, 1);
  assert.deepEqual(transport.calls.unsubscribed, ["room-review"]);
  assert.equal(transport.calls.unbound, 2);
});

test("room switch cleans old connection before new subscribe", () => {
  const transport = fakeTransport();
  const first = connectRoom({ createClient: transport.factory, roomId: "community", onMessage: () => {} });
  first();
  const second = connectRoom({ createClient: transport.factory, roomId: "review", onMessage: () => {} });
  assert.equal(transport.calls.disconnected, 1);
  assert.deepEqual(transport.calls.subscribed, ["room-community", "room-review"]);
  second();
  assert.equal(transport.calls.disconnected, 2);
});

test("rejects invalid room identifiers before opening socket", () => {
  const transport = fakeTransport();
  assert.throws(() => connectRoom({ createClient: transport.factory, roomId: "bad/../room", onMessage: () => {} }), /Invalid room ID/);
  assert.equal(transport.calls.created, 0);
});
