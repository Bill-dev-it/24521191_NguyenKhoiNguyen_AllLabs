import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../lib/firebase.js";
import { requestChat } from "../../chatApi.js";

export default function MessageComposer({ roomId, onPosted }) {
  const [user, setUser] = useState(() => auth?.currentUser ?? null);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState("");
  useEffect(() => auth ? onAuthStateChanged(auth, setUser) : undefined, []);
  async function submit(event) {
    event.preventDefault();
    const msg = text.trim();
    if (!user || pending || msg.length < 1 || msg.length > 1000) return;
    setPending(true);
    setFeedback("");
    try {
      const response = await requestChat({ method: "POST", roomId, text: msg });
      onPosted(response); // optimistic receive is deduplicated by _id in reducer
      setText("");
      setFeedback("Message saved.");
    } catch (err) { setFeedback(err.message); }
    finally { setPending(false); }
  }
  return (
    <form className="chat-panel" onSubmit={submit} aria-label="Send chat message">
      <h2>Post message</h2>
      <label htmlFor="chat-text">Message (1–1000 characters)</label>
      <textarea id="chat-text" value={text} maxLength={1000} rows={3}
        onChange={(e) => setText(e.target.value)} disabled={!user || pending} />
      <button className="chat-button" type="submit" disabled={!user || pending || !text.trim()}>
        {pending ? "Sending…" : "Send message"}
      </button>
      {!user && <p role="status">Sign in with Google before posting.</p>}
      {feedback && <p role="status">{feedback}</p>}
    </form>
  );
}
