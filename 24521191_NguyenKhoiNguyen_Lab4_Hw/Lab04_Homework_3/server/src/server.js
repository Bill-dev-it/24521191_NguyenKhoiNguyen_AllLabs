import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI missing. Configure server/.env');
await mongoose.connect(uri); // Mongoose 8 async/await; no deprecated flags
const port = Number(process.env.PORT ?? 5002);
const server = createApp().listen(port, '127.0.0.1', () => {
  console.log(`Swipe API listening at http://127.0.0.1:${port}`);
});
async function shutdown() {
  server.close();
  await mongoose.disconnect();
}
process.once('SIGINT', () => { void shutdown(); });
process.once('SIGTERM', () => { void shutdown(); });
