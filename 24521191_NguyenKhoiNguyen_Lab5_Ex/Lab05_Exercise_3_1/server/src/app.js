import express from "express";
import { reelsRouter } from "./routes/reels.js";
import { Message } from "./models/Message.js";
import { createRequireFirebase, createFirebaseVerifier } from "./auth/verifyFirebase.js";
import { createMessageRouter } from "./chat/messageRoutes.js";

export function createApp({ verifyToken = createFirebaseVerifier(), MessageModel = Message } = {}) {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "16kb" }));
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.use("/api/v2/reels", reelsRouter);
  app.use("/api/v2/chat", createMessageRouter({
    Message: MessageModel, requireFirebase: createRequireFirebase(verifyToken),
  }));
  app.use((err, _req, res, _next) => {
    console.error("API error:", err?.message);
    res.status(500).json({ error: "Internal server error" });
  });
  return app;
}
export default createApp();
