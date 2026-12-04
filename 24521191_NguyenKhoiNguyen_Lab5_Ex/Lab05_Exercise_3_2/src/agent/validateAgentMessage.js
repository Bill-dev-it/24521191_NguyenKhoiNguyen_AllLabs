const VALID_ROOMS = ["community", "review"];
export function validateAgentMessage(input) {
  if (!input || !VALID_ROOMS.includes(input.roomId)) return { ok: false, error: "Unsupported room" };
  if (typeof input.message !== "string") return { ok: false, error: "Message must be text" };
  const message = input.message.trim();
  if (!message || message.length > 1000) return { ok: false, error: "Message must have 1–1000 characters" };
  return { ok: true, roomId: input.roomId, message };
}
export async function executeWithConsent(input, { approve, post, signal } = {}) {
  const parsed = validateAgentMessage(input);
  if (!parsed.ok) return { error: parsed.error };
  if (typeof approve !== "function") return { error: "Human consent is unavailable" };
  signal?.throwIfAborted?.();
  const accepted = await approve(parsed, signal);
  if (!accepted) return { error: "The user canceled this action" };
  signal?.throwIfAborted?.();
  if (typeof post !== "function") return { error: "Posting is unavailable" };
  return post(parsed, signal);
}
