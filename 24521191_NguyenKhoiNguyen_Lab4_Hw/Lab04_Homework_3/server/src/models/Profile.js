import mongoose from 'mongoose';
const profileSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, match: /^p\d{2}$/ },
  order: { type: Number, required: true, min: 1 },
  name: { type: String, required: true, maxlength: 100 },
  initials: { type: String, required: true, maxlength: 4 },
  age: { type: Number, required: true, min: 18, max: 100 },
  role: { type: String, required: true, maxlength: 120 },
  bio: { type: String, required: true, maxlength: 500 },
});
export const Profile = mongoose.models.Profile ?? mongoose.model('Profile', profileSchema);
