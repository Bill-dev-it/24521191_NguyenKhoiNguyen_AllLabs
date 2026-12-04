export const VALID_ROOMS = Object.freeze(["community", "review"]);
export function validateRoom(roomId) {
  return typeof roomId === "string" && VALID_ROOMS.includes(roomId);
}
export function validateMessageInput(body) {
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (text.length < 1 || text.length > 1000) {
    return { ok: false, error: "Message must contain 1–1000 characters." };
  }
  return { ok: true, text };
}
export function toPublicMessage(doc) {
  return {
    _id: String(doc._id),
    roomId: doc.roomId,
    text: doc.text,
    senderName: doc.senderName,
    role: doc.role ?? "member",
    createdAt: new Date(doc.createdAt).toISOString(),
  };
}
