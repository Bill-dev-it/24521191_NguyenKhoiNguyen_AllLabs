/** Pusher transport lifecycle, free of React and safe to unit-test. */
export function connectRoom({ createClient, roomId, onMessage, onStatus = () => {} }) {
  if (!/^[a-z0-9-]{1,40}$/.test(roomId)) {
    throw new Error("Invalid room ID");
  }
  const pusher = createClient();
  const channelName = `room-${roomId}`;
  let cleaned = false;
  try {
    const channel = pusher.subscribe(channelName);
    const onChange = (states) => {
      if (!cleaned) onStatus(states.current ?? "unknown");
    };
    const onData = (message) => {
      if (!cleaned) onMessage(message);
    };
    pusher.connection.bind("state_change", onChange);
    channel.bind("chat-message", onData);
    return () => {
      if (cleaned) return;
      cleaned = true;
      channel.unbind("chat-message", onData);
      pusher.connection.unbind("state_change", onChange);
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  } catch (error) {
    pusher.disconnect();
    throw error;
  }
}
