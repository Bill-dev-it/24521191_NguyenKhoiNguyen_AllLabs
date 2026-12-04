import { useCallback, useEffect, useRef, useState } from "react";
import { ConsentContext } from "./ConsentContext.js";
import styles from "./consent.module.css";

/** Native modal: agent cannot approve; only a human browser click can resolve true. */
export default function ConsentProvider({ children }) {
  const dialogRef = useRef(null);
  const pendingRef = useRef(null);
  const [request, setRequest] = useState(null);

  const finish = useCallback((accepted) => {
    const pending = pendingRef.current;
    if (!pending) return;
    pendingRef.current = null;
    pending.signal?.removeEventListener("abort", pending.abort);
    setRequest(null);
    if (dialogRef.current?.open) dialogRef.current.close();
    pending.resolve(accepted);
  }, []);

  const requestApproval = useCallback(({ roomId, message }, signal) => {
    if (pendingRef.current || signal?.aborted) return Promise.resolve(false);
    return new Promise((resolve) => {
      const abort = () => finish(false);
      pendingRef.current = { resolve, signal, abort };
      signal?.addEventListener("abort", abort, { once: true });
      setRequest({ roomId, message });
    });
  }, [finish]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (request && dialog && !dialog.open) dialog.showModal();
  }, [request]);
  useEffect(() => () => {
    const pending = pendingRef.current;
    if (pending) {
      pending.signal?.removeEventListener("abort", pending.abort);
      pending.resolve(false);
      pendingRef.current = null;
    }
  }, []);
  return (
    <ConsentContext.Provider value={{ requestApproval }}>
      {children}
      <dialog ref={dialogRef} className={styles.dialog}
        aria-labelledby="approval-title" aria-describedby="approval-summary"
        onCancel={(e) => { e.preventDefault(); finish(false); }}>
        <h2 id="approval-title">Approve agent message?</h2>
        <p id="approval-summary">A browser agent requests permission to publish the following public message.</p>
        <dl><dt>Room</dt><dd>{request?.roomId}</dd>
          <dt>Message</dt><dd className={styles.preview}>{request?.message}</dd></dl>
        <p>The message is not sent unless you select <strong>Approve and send</strong>.</p>
        <div className={styles.actions}>
          <button type="button" onClick={() => finish(false)}>Cancel</button>
          <button type="button" onClick={() => finish(true)}>Approve and send</button>
        </div>
      </dialog>
    </ConsentContext.Provider>
  );
}
