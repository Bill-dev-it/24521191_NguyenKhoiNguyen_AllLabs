import 'dotenv/config';
import mongoose from 'mongoose';
import { Dossier } from './tribunal/models.js';

if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI missing. Configure server/.env');
await mongoose.connect(process.env.MONGODB_URI);
try {
  const dueAt = new Date(Date.now() + 48 * 3600_000);
  const examples = [
    {
      playerID: 'himass', displayName: 'Himass', team: 'Tribunal Demo A', caseID: 'FAIR-HM-001',
      allegation: 'Disputed match-integrity penalty',
      reviewSummary: 'Illustrative case: review context and repeat-offense evidence before upholding any sanction.',
      status: 'open', matchesReviewed: 120, flaggedMatches: 28, penaltiesIssued: 14,
      peerMedianPenaltiesPer100: 5.8, dueAt,
    },
    {
      playerID: 'tanvuu', displayName: 'TanVuu', team: 'Tribunal Demo B', caseID: 'FAIR-TV-002',
      allegation: 'Disputed automated sportsmanship flag',
      reviewSummary: 'Illustrative case: check chat context and threshold calibration.',
      status: 'open', matchesReviewed: 140, flaggedMatches: 12, penaltiesIssued: 5,
      peerMedianPenaltiesPer100: 4.2, dueAt,
    },
  ];
  for (const item of examples) {
    await Dossier.updateOne({ playerID: item.playerID }, { $setOnInsert: item }, { upsert: true });
  }
  console.log('Tribunal seed completed: 2 example dossiers. Existing records preserved.');
} finally {
  await mongoose.disconnect();
}
