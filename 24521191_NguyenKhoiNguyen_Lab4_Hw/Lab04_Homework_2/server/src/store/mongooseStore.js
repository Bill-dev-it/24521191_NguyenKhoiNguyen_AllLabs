import mongoose from 'mongoose';
import { Profile } from '../models/Profile.js';
import { Swipe } from '../models/Swipe.js';
import { toAction } from '../core/swipeContracts.js';

function storeError(status, message) {
  return Object.assign(new Error(message), { status });
}

export const mongooseStore = {
  async listProfiles() {
    return Profile.find().sort({ order: 1 }).lean().exec();
  },
  async listSwipes(sessionId) {
    return Swipe.find({ sessionId }).sort({ createdAt: 1, _id: 1 }).lean().exec();
  },
  async addSwipe({ sessionId, profileId, direction }) {
    // Lab scope: single-client session, sequential request locking on UI.
    const [profiles, history] = await Promise.all([
      Profile.find().sort({ order: 1 }).lean().exec(),
      Swipe.find({ sessionId }).sort({ createdAt: 1, _id: 1 }).lean().exec(),
    ]);
    const next = profiles[history.length];
    if (!next || next.id !== profileId) {
      throw storeError(409, 'Profile does not match the next queue item');
    }
    const created = await Swipe.create({ sessionId, profileId, direction, action: toAction(direction) });
    return created.toObject();
  },
  async undoLastSwipe(id, sessionId) {
    if (!mongoose.isValidObjectId(id)) throw storeError(400, 'Invalid swipe ID');
    const last = await Swipe.findOne({ sessionId }).sort({ createdAt: -1, _id: -1 }).lean().exec();
    if (!last) throw storeError(404, 'No swipes found for session');
    if (String(last._id) !== id) throw storeError(409, 'Only the most recent swipe can be undone');
    const deleted = await Swipe.findOneAndDelete({ _id: id, sessionId }).lean().exec();
    if (!deleted) throw storeError(409, 'Swipe was already removed');
    return deleted;
  },
};
