import mongoose from 'mongoose';
const swipeSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, index: true },
  profileId: { type: String, required: true },
  direction: { type: String, required: true, enum: ['left','right','up'] },
  action: { type: String, required: true, enum: ['LIKE','PASS'] },
}, { timestamps: true });
swipeSchema.index({ sessionId: 1, createdAt: 1, _id: 1 });
export const Swipe = mongoose.models.Swipe ?? mongoose.model('Swipe', swipeSchema);
