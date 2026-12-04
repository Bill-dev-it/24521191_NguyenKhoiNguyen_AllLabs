import { auth } from "./lib/firebase.js";

export async function requestChat({ method = "GET", roomId, text, signal }) {
  if (!["community", "review"].includes(roomId)) throw Error("Invalid room");
  const user = auth?.currentUser;
  if (!user) throw Error("Sign in with Google to use chat");
  const token = await user.getIdToken();
  const url = `/api/v2/chat/${roomId}/messages`;
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(method === "POST" ? { "Content-Type": "application/json" } : {}) },
    ...(method === "POST" ? { body: JSON.stringify({ text }) } : {}),
    signal,
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw Error(body.error || `Chat API HTTP ${res.status}`);
  return body;
}
