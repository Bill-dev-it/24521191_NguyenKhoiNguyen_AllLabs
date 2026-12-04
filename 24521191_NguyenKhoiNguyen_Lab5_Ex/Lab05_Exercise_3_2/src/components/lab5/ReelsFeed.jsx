import { useEffect, useRef, useState } from "react";
import ReelCard from "./ReelCard.jsx";
import "../../reels.css";

export default function ReelsFeed() {
  const viewportRef = useRef(null);
  const [clips, setClips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/v2/reels", { signal: controller.signal });
        if (!response.ok) throw new Error(`API returned HTTP ${response.status}`);
        setClips(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  function handleEndorsed(updated) {
    setClips((previous) => previous.map((clip) => clip._id === updated._id ? updated : clip));
  }

  if (loading) return <p role="status">Loading reels from MongoDB...</p>;
  if (error) return <p role="alert">Cannot load reels: {error}. Start the backend on port 5000.</p>;
  if (clips.length === 0) return <p role="status">No reels found. Run the backend seed command.</p>;

  return (
    <section aria-label="Vertical video reels">
      <p>Demo video feed. Scroll vertically to change the active reel.</p>
      <div ref={viewportRef} className="reels-feed">
        {clips.map((clip) => (
          <ReelCard key={clip._id} clip={clip} viewportRef={viewportRef} onEndorsed={handleEndorsed} />
        ))}
      </div>
    </section>
  );
}
