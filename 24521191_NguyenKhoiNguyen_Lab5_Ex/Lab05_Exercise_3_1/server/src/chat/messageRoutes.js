import { Router } from "express";
import { validateRoom, validateMessageInput, toPublicMessage } from "./validateMessage.js";

export function createMessageRouter({ Message, requireFirebase }) {
  const router = Router();
  router.use(requireFirebase);

  router.get("/:roomId/messages", async (req, res) => {
    if (!validateRoom(req.params.roomId)) return res.status(400).json({ error: "Invalid room" });
    // Limit reads to most recent 50, return chronological order for accessible UI.
    const results = await Message.find({ roomId: req.params.roomId })
      .sort({ createdAt: -1 }).limit(50).lean();
    return res.json(results.reverse().map(toPublicMessage));
  });

  router.post("/:roomId/messages", async (req, res) => {
    if (!validateRoom(req.params.roomId)) return res.status(400).json({ error: "Invalid room" });
    const input = validateMessageInput(req.body);
    if (!input.ok) return res.status(400).json({ error: input.error });
    const senderName = String(req.authUser.name).slice(0, 80);
    const doc = await Message.create({
      roomId: req.params.roomId,
      text: input.text,
      senderUid: req.authUser.uid,
      senderName,
      role: "member", // never trust a client-supplied role or senderUid
    });
    return res.status(201).json(toPublicMessage(doc));
  });
  return router;
}
