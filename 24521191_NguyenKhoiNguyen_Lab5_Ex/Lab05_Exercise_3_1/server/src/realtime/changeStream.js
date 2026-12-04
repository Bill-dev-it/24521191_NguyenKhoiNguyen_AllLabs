import { EventEmitter } from "node:events";
import { toPublicMessage } from "../chat/validateMessage.js";

/** Starts one insert-only stream at a time, with bounded retries and stop cleanup. */
export function startMessageChangeStream({ watch, publish, onState = () => {},
  scheduler = (fn, ms) => setTimeout(fn, ms), clearScheduled = clearTimeout,
  retryMs = 1500 }) {
  const events = new EventEmitter();
  let stopped = false;
  let current = null;
  let timer = null;
  let attempt = 0;

  function open() {
    if (stopped || current) return;
    try {
      const stream = watch([{ $match: { operationType: "insert" } }]);
      current = stream;
      attempt++;
      onState("watching");
      stream.on("change", async (change) => {
        if (stopped || change.operationType !== "insert" || !change.fullDocument) return;
        const doc = change.fullDocument;
        try {
          const msg = toPublicMessage(doc);
          await publish(`room-${msg.roomId}`, "chat-message", msg);
          events.emit("published", msg);
        } catch (err) { events.emit("publish-error", err); }
      });
      stream.on("error", (err) => {
        events.emit("stream-error", err);
        recover(stream);
      });
      stream.on("close", () => recover(stream));
    } catch (err) {
      onState("retrying");
      events.emit("stream-error", err);
      scheduleRetry();
    }
  }
  function recover(stream) {
    if (stopped || current !== stream) return;
    current = null;
    stream.removeAllListeners("change");
    stream.removeAllListeners("error");
    stream.removeAllListeners("close");
    void stream.close?.().catch?.(() => {});
    onState("retrying");
    scheduleRetry();
  }
  function scheduleRetry() {
    if (stopped || timer !== null) return;
    timer = scheduler(() => { timer = null; open(); }, Math.min(retryMs * Math.max(1, attempt), 10000));
  }
  open();
  return {
    events,
    stop() {
      if (stopped) return;
      stopped = true;
      if (timer !== null) { clearScheduled(timer); timer = null; }
      if (current) {
        const old = current;
        current = null;
        old.removeAllListeners("change");
        old.removeAllListeners("error");
        old.removeAllListeners("close");
        void old.close?.().catch?.(() => {});
      }
      onState("stopped");
    },
  };
}
