import mongoose from "mongoose";
import { EvidenceReel } from "./models/EvidenceReel.js";

const demoReels = [
  { seedKey: "reel-001", title: "Sample POV Clip 01", player: "Himass", videoUrl: "/videos/demo-01.mp4", fps: 60, verticalRecoilDeg: 0 },
  { seedKey: "reel-002", title: "Sample POV Clip 02", player: "TanVuu", videoUrl: "/videos/demo-02.mp4", fps: 60, verticalRecoilDeg: 0 },
  { seedKey: "reel-003", title: "Sample POV Clip 03", player: "Himass", videoUrl: "/videos/demo-03.mp4", fps: 60, verticalRecoilDeg: 0 },
];

if (!process.env.MONGODB_URI) throw new Error("Missing MONGODB_URI");
await mongoose.connect(process.env.MONGODB_URI);
try {
  for (const reel of demoReels) {
    await EvidenceReel.updateOne(
      { seedKey: reel.seedKey },
      { $setOnInsert: reel },
      { upsert: true }
    );
  }
  console.log("Seed complete; three sample reels exist without resetting counters.");
} finally {
  await mongoose.disconnect();
}
