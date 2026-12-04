import test from "node:test";
import assert from "node:assert/strict";
import {
  appReducer,
  initialState,
} from "../src/state/appReducer.js";

test("toggles theme without mutating previous state", () => {
  const before = Object.freeze({ ...initialState });
  const after = appReducer(before, { type: "TOGGLE_THEME" });

  assert.equal(before.theme, "dark");
  assert.equal(after.theme, "light");
  assert.equal(after.activeTab, before.activeTab);
  assert.notStrictEqual(after, before);
});

test("switches active tab through a valid action", () => {
  const after = appReducer(initialState, {
    type: "SET_ACTIVE_TAB",
    payload: "evidence",
  });

  assert.equal(after.activeTab, "evidence");
  assert.equal(initialState.activeTab, "reels");
});

test("ignores invalid tabs", () => {
  const after = appReducer(initialState, {
    type: "SET_ACTIVE_TAB",
    payload: "unknown",
  });

  assert.strictEqual(after, initialState);
});

test("accepts positive pages and rejects invalid values", () => {
  assert.equal(
    appReducer(initialState, {
      type: "SET_PAGE",
      payload: 2,
    }).currentPage,
    2
  );

  assert.strictEqual(
    appReducer(initialState, {
      type: "SET_PAGE",
      payload: 0,
    }),
    initialState
  );
});

test("returns previous state for unknown actions", () => {
  assert.strictEqual(
    appReducer(initialState, { type: "NOOP" }),
    initialState
  );
});
