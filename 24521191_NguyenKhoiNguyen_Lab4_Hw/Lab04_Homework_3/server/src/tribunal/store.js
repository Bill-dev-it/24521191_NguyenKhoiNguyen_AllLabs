import { Dossier, Appeal } from './models.js';

export const tribunalStore = {
  async listDossiers() {
    return Dossier.find({}).sort({ playerID: 1 }).select('playerID displayName team caseID status dueAt').lean().exec();
  },
  async getDossier(playerID) {
    return Dossier.findOne({ playerID }).lean().exec();
  },
  async getLatestAppeal(playerID) {
    return Appeal.findOne({ playerID }).sort({ submittedAt: -1, _id: -1 }).lean().exec();
  },
  async addAppeal(input) {
    const created = await Appeal.create(input);
    return created.toObject();
  },
};
