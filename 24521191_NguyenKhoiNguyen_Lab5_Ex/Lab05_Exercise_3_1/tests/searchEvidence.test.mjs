import test from "node:test";
import assert from "node:assert/strict";
import { searchEvidenceClips } from "../src/agent/searchEvidence.js";
const clips = [
 { _id: "a", tag: "Himass", title: "One", fpsTarget: 60 },
 { _id: "b", tag: "TanVuu", title: "Two", fpsTarget: 60 },
 { _id: "c", tag: "TanVuu", title: "Three", fpsTarget: 60 },
];
test("search is filtered, capped and nonmutating", () => {
  const original = structuredClone(clips);
  const result = searchEvidenceClips(clips, { player: "tanvuu", limit: 1 });
  assert.equal(result.total, 2); assert.equal(result.clips.length, 1);
  assert.deepEqual(clips, original);
});
test("returns limited public fields only", () => {
  const result = searchEvidenceClips([{ ...clips[0], secret: "never" }]);
  assert.equal(Object.hasOwn(result.clips[0], "secret"), false);
});
test("invalid queries do not search", () => {
  assert.ok(searchEvidenceClips(clips, { limit: 999 }).error);
  assert.ok(searchEvidenceClips(clips, { player: "x".repeat(90) }).error);
});
