import { Link } from "react-router";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../lib/firebase.js";
import { useAppDispatch } from "../../context/useAppDispatch.js";
import { useAppState } from "../../context/useAppState.js";
import { useRealtimeRoom } from "../../hooks/useRealtimeRoom.js";
import { requestChat } from "../../chatApi.js";
import FirebaseAuthPanel from "./FirebaseAuthPanel.jsx";
import MessageComposer from "./MessageComposer.jsx";
import "../../chat.css";
const ROOMS = [{ id: "community", label: "Community Appeal" }, { id: "review", label: "Evidence Review" }];

export default function ChatWorkspace() {
  const { activeRoom = "community", messagesByRoom = {} } = useAppState();
  const dispatch = useAppDispatch();
  const connectionStatus = useRealtimeRoom(activeRoom);
  const messages = messagesByRoom[activeRoom] ?? [];
  const [user, setUser] = useState(() => auth?.currentUser ?? null);
  const [historyError, setHistoryError] = useState("");
  useEffect(() => auth ? onAuthStateChanged(auth, setUser) : undefined, []);
  useEffect(() => {
    if (!user) return undefined;
    const controller = new AbortController();
    void requestChat({ roomId: activeRoom, signal: controller.signal })
      .then((items) => {
        setHistoryError("");
        items.forEach((msg) => dispatch({
          type: "APPEND_MESSAGE", payload: { roomId: activeRoom, message: msg },
        }));
      })
      .catch((err) => { if (!controller.signal.aborted) setHistoryError(err.message); });
    return () => controller.abort();
  }, [activeRoom, user, dispatch]);
  const append = (message) => dispatch({ type: "APPEND_MESSAGE", payload: { roomId: activeRoom, message } });
  return (
    <main className="chat-shell">
      <header>
        <p className="chat-eyebrow">LAB05 / EXERCISE 2.2</p>
        <h1>Real-Time Chat Workspace</h1>
        <p>Room-scoped realtime messages with server-verified Firebase identity.</p>
        <Link to="/evidence">Back to Evidence Dashboard</Link>
      </header>
      <FirebaseAuthPanel />
      <section className="chat-panel" aria-labelledby="rooms-heading">
        <h2 id="rooms-heading">Rooms</h2>
        <div className="chat-actions" role="group" aria-label="Select chat room">
          {ROOMS.map((room) => (
            <button key={room.id} className="chat-button" type="button"
              aria-pressed={activeRoom === room.id}
              onClick={() => dispatch({ type: "SET_ACTIVE_ROOM", payload: room.id })}>
              {room.label}
            </button>
          ))}
        </div>
        <p role="status">Pusher connection: <strong>{connectionStatus}</strong></p>
        {connectionStatus === "not-configured" && <p>Pusher is not configured. Chat history and posting use the API; realtime updates require credentials.</p>}
      </section>
      <section className="chat-panel" aria-labelledby="messages-heading">
        <h2 id="messages-heading">Messages — {activeRoom}</h2>
        {historyError && <p role="alert">History load: {historyError}</p>}
        <ol className="chat-messages" aria-live="polite" aria-relevant="additions text">
          {messages.map((message) => (
            <li key={message._id}><strong>{message.senderName}</strong><p>{message.text}</p>
              {message.createdAt && <small>{message.createdAt}</small>}</li>
          ))}
        </ol>
        {messages.length === 0 && <p>No messages loaded yet.</p>}
      </section>
      <MessageComposer roomId={activeRoom} onPosted={append} />
    </main>
  );
}
