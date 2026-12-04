import mongoose from "mongoose";

const evidenceReelSchema = new mongoose.Schema(
  {
    seedKey: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    player: { type: String, required: true, trim: true },
    videoUrl: { type: String, required: true, trim: true },
    fps: { type: Number, required: true, min: 1, default: 60 },
    verticalRecoilDeg: { type: Number, required: true, default: 0 },
    endorsements: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

evidenceReelSchema.index({ createdAt: -1, endorsements: -1 });

export const EvidenceReel = mongoose.model("EvidenceReel", evidenceReelSchema);
