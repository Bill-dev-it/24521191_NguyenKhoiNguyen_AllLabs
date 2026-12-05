import mongoose from 'mongoose';

const dossierSchema = new mongoose.Schema({
  playerID: { type: String, required: true, unique: true, enum: ['himass', 'tanvuu'] },
  displayName: { type: String, required: true },
  team: { type: String, required: true },
  caseID: { type: String, required: true, unique: true },
  allegation: { type: String, required: true },
  reviewSummary: { type: String, required: true },
  status: { type: String, enum: ['open', 'closed'], default: 'open' },
  matchesReviewed: { type: Number, min: 1, required: true },
  flaggedMatches: { type: Number, min: 0, required: true },
  penaltiesIssued: { type: Number, min: 0, required: true },
  peerMedianPenaltiesPer100: { type: Number, min: 0.001, required: true },
  dueAt: { type: Date, required: true },
}, { timestamps: true, versionKey: false });

const appealSchema = new mongoose.Schema({
  playerID: { type: String, enum: ['himass', 'tanvuu'], required: true, index: true },
  caseID: { type: String, required: true },
  reason: { type: String, enum: ['false-positive', 'context-missing', 'procedural-error'], required: true },
  statement: { type: String, minlength: 30, maxlength: 1200, required: true },
  evidenceUrl: { type: String, default: '' },
  status: { type: String, enum: ['submitted', 'under-review', 'resolved'], default: 'submitted' },
  submittedAt: { type: Date, default: Date.now, required: true },
}, { versionKey: false });

export const Dossier = mongoose.models.Lab04TribunalDossier || mongoose.model('Lab04TribunalDossier', dossierSchema);
export const Appeal = mongoose.models.Lab04TribunalAppeal || mongoose.model('Lab04TribunalAppeal', appealSchema);
