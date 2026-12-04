import mongoose from "mongoose";
import app from "./app.js";

const uri = process.env.MONGODB_URI;
const port = Number(process.env.PORT ?? 5000);
if (!uri) throw new Error("MONGODB_URI is missing in server/.env");

await mongoose.connect(uri);
console.log("MongoDB connection established");

const server = app.listen(port, "127.0.0.1", () => {
  console.log(`API listening at http://127.0.0.1:${port}`);
});

async function shutdown() {
  server.close();
  await mongoose.disconnect();
  process.exit(0);
}
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
