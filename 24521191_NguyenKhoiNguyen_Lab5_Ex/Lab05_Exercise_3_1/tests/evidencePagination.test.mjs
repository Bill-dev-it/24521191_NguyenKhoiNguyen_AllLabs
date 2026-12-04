import test from "node:test";
import assert from "node:assert/strict";

import {
  appReducer,
  initialState,
} from "../src/state/appReducer.js";

import {
  selectEvidencePage,
} from "../src/state/selectEvidencePage.js";

test("14 clips split into 6, 6, and 2", () => {
  const first = selectEvidencePage({
    ...initialState,
    currentPage: 1,
  });

  const second = selectEvidencePage({
    ...initialState,
    currentPage: 2,
  });

  const last = selectEvidencePage({
    ...initialState,
    currentPage: 3,
  });

  assert.equal(first.visibleItems.length, 6);
  assert.equal(second.visibleItems.length, 6);
  assert.equal(last.visibleItems.length, 2);
  assert.equal(last.totalPages, 3);
});

test("filters clips by player", () => {
  const result = selectEvidencePage({
    ...initialState,
    filterTag: "Himass",
  });

  assert.equal(result.filteredCount, 7);

  assert.ok(
    result.visibleItems.every(
      (clip) => clip.tag === "Himass"
    )
  );
});

test("clamps out-of-range pages", () => {
  const input = {
    ...initialState,
    currentPage: 999,
  };

  const result = selectEvidencePage(input);

  assert.equal(result.page, 3);
  assert.equal(input.currentPage, 999);
});

test("filter change resets page", () => {
  const next = appReducer(
    { ...initialState, currentPage: 3 },
    {
      type: "SET_FILTER_TAG",
      payload: "TanVuu",
    }
  );

  assert.equal(next.currentPage, 1);
  assert.equal(next.filterTag, "TanVuu");
});

test("preserves existing tab actions", () => {
  const next = appReducer(initialState, {
    type: "SET_ACTIVE_TAB",
    payload: "evidence",
  });

  assert.equal(next.activeTab, "evidence");
});
