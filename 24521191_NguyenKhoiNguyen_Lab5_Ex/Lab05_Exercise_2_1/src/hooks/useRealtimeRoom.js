import { useEffect, useState } from "react";
import Pusher from "pusher-js";
import { useAppDispatch } from "../context/useAppDispatch.js";
import { connectRoom } from "../realtime/connectRoom.js";

// VITE_* values here are publishable client identifiers, NOT Pusher's server secret.
const key = import.meta.env.VITE_PUSHER_KEY;
const cluster = import.meta.env.VITE_PUSHER_CLUSTER;
const configured = Boolean(key && cluster);

export function useRealtimeRoom(roomId) {
  const dispatch = useAppDispatch();
  const [connectionStatus, setConnectionStatus] = useState("connecting");

  useEffect(() => {
    if (!configured) return undefined;
    const disconnect = connectRoom({
      roomId,
      createClient: () => new Pusher(key, { cluster, forceTLS: true }),
      onStatus: setConnectionStatus,
      onMessage: (raw) => {
        // Treat incoming realtime data as untrusted, never as instructions/HTML.
        if (!raw || typeof raw !== "object" || typeof raw._id !== "string" ||
            typeof raw.text !== "string" || typeof raw.senderName !== "string") return;
        dispatch({
          type: "APPEND_MESSAGE",
          payload: {
            roomId,
            message: {
              _id: raw._id,
              text: raw.text.slice(0, 1000),
              senderName: raw.senderName.slice(0, 80),
              createdAt: typeof raw.createdAt === "string" ? raw.createdAt : "",
            },
          },
        });
      },
    });
    return disconnect;
  }, [roomId, dispatch]); // NEVER [messages] — avoids reconnect per event.

  return configured ? connectionStatus : "not-configured";
}
