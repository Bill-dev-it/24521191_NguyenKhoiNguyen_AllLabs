import { Router } from "express";
import mongoose from "mongoose";
import { EvidenceReel } from "../models/EvidenceReel.js";

export const reelsRouter = Router();

// List real MongoDB documents, including their ObjectId _id.
reelsRouter.get("/", async (_req, res) => {
  const reels = await EvidenceReel.find().sort({ seedKey: 1 }).lean();
  res.status(200).json(reels);
});

// Exercise 1.2 contract: only +1; client cannot choose the delta.
reelsRouter.patch("/:id/endorse", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid reel ID" });
  }

  const updated = await EvidenceReel.findByIdAndUpdate(
    req.params.id,
    { $inc: { endorsements: 1 } },
    { new: true, runValidators: true }
  );

  if (!updated) {
    return res.status(404).json({ error: "Reel not found" });
  }

  return res.status(200).json(updated);
});
