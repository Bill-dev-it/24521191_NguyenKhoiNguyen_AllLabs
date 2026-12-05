import 'dotenv/config';
import mongoose from 'mongoose';
import { Profile } from './models/Profile.js';
import { SEED_PROFILES } from './data/seedProfiles.js';

if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI missing in server/.env');
await mongoose.connect(process.env.MONGODB_URI);
try {
  await Profile.bulkWrite(SEED_PROFILES.map((profile) => ({
    updateOne: { filter: { id: profile.id }, update: { $set: profile }, upsert: true },
  })));
  console.log(`Seed complete: ${SEED_PROFILES.length} demo profiles available`);
} finally {
  await mongoose.disconnect();
}
