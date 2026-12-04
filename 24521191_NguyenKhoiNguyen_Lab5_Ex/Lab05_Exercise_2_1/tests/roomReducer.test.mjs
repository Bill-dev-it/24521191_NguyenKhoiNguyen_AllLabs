import test from "node:test";
import assert from "node:assert/strict";
import { appReducer, initialState } from "../src/state/appReducer.js";

test("switches only to allowed chat rooms", () => {
  const next = appReducer(initialState, { type: "SET_ACTIVE_ROOM", payload: "review" });
  assert.equal(next.activeRoom, "review");
  assert.equal(initialState.activeRoom, "community");
  assert.strictEqual(appReducer(initialState, { type: "SET_ACTIVE_ROOM", payload: "../admin" }), initialState);
});

test("appends messages by room and ignores duplicate ids", () => {
  const data = { _id: "m-1", text: "hello", senderName: "Example" };
  const next = appReducer(initialState, { type: "APPEND_MESSAGE", payload: { roomId: "community", message: data } });
  assert.equal(next.messagesByRoom.community.length, 1);
  const duplicate = appReducer(next, { type: "APPEND_MESSAGE", payload: { roomId: "community", message: data } });
  assert.strictEqual(duplicate, next);
});

test("rejects invalid room for message and keeps previous state", () => {
  const next = appReducer(initialState, { type: "APPEND_MESSAGE", payload: { roomId: "invalid", message: { _id: "m-2" } } });
  assert.strictEqual(next, initialState);
});
