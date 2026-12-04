import { Link } from "react-router";
import { useAppDispatch } from "../../context/useAppDispatch.js";
import { useAppState } from "../../context/useAppState.js";
import { useRealtimeRoom } from "../../hooks/useRealtimeRoom.js";
import FirebaseAuthPanel from "./FirebaseAuthPanel.jsx";
import "../../chat.css";

const ROOMS = [
  { id: "community", label: "Community Appeal" },
  { id: "review", label: "Evidence Review" },
];

export default function ChatWorkspace() {
  const { activeRoom = "community", messagesByRoom = {} } = useAppState();
  const dispatch = useAppDispatch();
  const connectionStatus = useRealtimeRoom(activeRoom);
  const messages = messagesByRoom[activeRoom] ?? [];

  return (
    <main className="chat-shell">
      <header>
        <p className="chat-eyebrow">LAB05 / EXERCISE 2.1</p>
        <h1>Real-Time Chat Workspace</h1>
        <p>Room-scoped Pusher subscription and Firebase modular authentication.</p>
        <Link to="/evidence">Back to Evidence Dashboard</Link>
      </header>

      <FirebaseAuthPanel />
      <section className="chat-panel" aria-labelledby="rooms-heading">
        <h2 id="rooms-heading">Rooms</h2>
        <div className="chat-actions" role="group" aria-label="Select chat room">
          {ROOMS.map((room) => (
            <button
              key={room.id}
              className="chat-button"
              type="button"
              aria-pressed={activeRoom === room.id}
              onClick={() => dispatch({ type: "SET_ACTIVE_ROOM", payload: room.id })}
            >
              {room.label}
            </button>
          ))}
        </div>
        <p role="status">Pusher connection: <strong>{connectionStatus}</strong></p>
        {connectionStatus === "not-configured" &&
          <p>Read-only UI preview. Set VITE_PUSHER_KEY and VITE_PUSHER_CLUSTER to connect live.</p>}
      </section>

      <section className="chat-panel" aria-labelledby="messages-heading">
        <h2 id="messages-heading">Messages — {activeRoom}</h2>
        <ol className="chat-messages" aria-live="polite" aria-relevant="additions text">
          {messages.map((message) => (
            <li key={message._id}>
              <strong>{message.senderName}</strong>
              <p>{message.text}</p>
              {message.createdAt && <small>{message.createdAt}</small>}
            </li>
          ))}
        </ol>
        {messages.length === 0 && <p>No messages received in this room yet.</p>}
      </section>
      <p>Message posting is intentionally disabled until Exercise 2.2 adds the authenticated server API.</p>
    </main>
  );
}
