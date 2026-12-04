import mongoose from "mongoose";

export const VALID_ROOMS = Object.freeze(["community", "review"]);
export const messageSchema = new mongoose.Schema({
  roomId: { type: String, enum: VALID_ROOMS, required: true, index: true },
  text: { type: String, required: true, trim: true, minlength: 1, maxlength: 1000 },
  senderUid: { type: String, required: true, trim: true, maxlength: 128 },
  senderName: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, enum: ["member", "moderator"], default: "member" },
}, { timestamps: true });
messageSchema.index({ roomId: 1, createdAt: -1 });
export const Message = mongoose.models.Message ?? mongoose.model("Message", messageSchema);
