import mongoose from "mongoose";
import app from "./app.js";
import { Message } from "./models/Message.js";
import { startMessageChangeStream } from "./realtime/changeStream.js";
import { createPusherPublisher } from "./realtime/pusherServer.js";

const port = Number(process.env.PORT ?? 5000);
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI required in server/.env");
await mongoose.connect(uri);
console.log("MongoDB connected");

const publish = createPusherPublisher();
let watcher = null;
if (publish) {
  // Requires replica set. Keep API available if stream deployment is misconfigured;
  // the watcher emits errors, but never falsifies successful broadcasts.
  watcher = startMessageChangeStream({
    watch: (pipeline) => Message.watch(pipeline),
    publish,
    onState: (state) => console.log(`Change stream: ${state}`),
  });
  watcher.events.on("stream-error", (err) => console.error("Change stream failure:", err?.message));
  watcher.events.on("publish-error", (err) => console.error("Pusher publish failure:", err?.message));
} else {
  console.warn("Pusher not configured; messages persist but live broadcasts are disabled.");
}

const server = app.listen(port, "127.0.0.1", () => {
  console.log(`API listening at http://127.0.0.1:${port}`);
});
let closing = false;
async function shutdown() {
  if (closing) return;
  closing = true;
  watcher?.stop();
  await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
}
process.once("SIGINT", () => { void shutdown().then(() => process.exit(0)); });
process.once("SIGTERM", () => { void shutdown().then(() => process.exit(0)); });
