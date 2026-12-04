import { useState } from "react";

export default function EndorseButton({ clip, onEndorsed }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function endorse() {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch(`/api/v2/reels/${clip._id}/endorse`, {
        method: "PATCH",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Endorse request failed");
      onEndorsed(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="endorse-control">
      <button type="button" disabled={pending} onClick={endorse} aria-label={`Endorse ${clip.title}`}>
        {pending ? "Submitting…" : "Endorse"}
      </button>
      <output aria-live="polite">Endorsements: {clip.endorsements}</output>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
