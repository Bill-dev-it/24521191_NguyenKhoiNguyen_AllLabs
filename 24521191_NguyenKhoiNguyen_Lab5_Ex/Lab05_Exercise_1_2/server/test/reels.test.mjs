import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import app from "../src/app.js";
import { EvidenceReel } from "../src/models/EvidenceReel.js";

let server;
let baseUrl;
let doc;

before(async () => {
  const testUri = process.env.TEST_MONGODB_URI;
  if (!testUri || testUri === process.env.MONGODB_URI || !testUri.includes("lab05_reels_test")) {
    throw new Error("Use a dedicated TEST_MONGODB_URI containing lab05_reels_test");
  }
  await mongoose.connect(testUri);
  doc = await EvidenceReel.create({
    seedKey: `integration-${randomUUID()}`,
    title: "Integration Test Reel",
    player: "Test",
    videoUrl: "/videos/demo-01.mp4",
    fps: 60,
    verticalRecoilDeg: 0,
  });
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (doc && mongoose.connection.readyState === 1) {
    await EvidenceReel.deleteOne({ _id: doc._id });
  }
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
});

test("GET returns seeded test document with _id", async () => {
  const response = await fetch(`${baseUrl}/api/v2/reels`);
  assert.equal(response.status, 200);
  const items = await response.json();
  assert.ok(items.some((item) => item._id === String(doc._id)));
});

test("PATCH increments numeric endorsements", async () => {
  const response = await fetch(`${baseUrl}/api/v2/reels/${doc.id}/endorse`, { method: "PATCH" });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.endorsements, 1);
  assert.equal(typeof body.endorsements, "number");
});

test("PATCH rejects malformed ID with HTTP 400", async () => {
  const response = await fetch(`${baseUrl}/api/v2/reels/incorrect/endorse`, { method: "PATCH" });
  assert.equal(response.status, 400);
});

test("PATCH returns HTTP 404 for absent ObjectId", async () => {
  const absent = new mongoose.Types.ObjectId();
  const response = await fetch(`${baseUrl}/api/v2/reels/${absent}/endorse`, { method: "PATCH" });
  assert.equal(response.status, 404);
});

test("30 concurrent PATCH requests increment exactly 30 times", async () => {
  const beforeValue = (await EvidenceReel.findById(doc._id)).endorsements;
  const responses = await Promise.all(
    Array.from({ length: 30 }, () =>
      fetch(`${baseUrl}/api/v2/reels/${doc.id}/endorse`, { method: "PATCH" })
    )
  );
  assert.ok(responses.every((response) => response.status === 200));
  const afterValue = (await EvidenceReel.findById(doc._id)).endorsements;
  assert.equal(afterValue - beforeValue, 30);
});
