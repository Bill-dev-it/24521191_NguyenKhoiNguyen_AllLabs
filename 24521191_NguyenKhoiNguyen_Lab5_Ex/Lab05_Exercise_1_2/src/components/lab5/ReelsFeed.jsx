import { useRef } from "react";
import ReelCard from "./ReelCard.jsx";
import { REELS_CLIPS } from "../../data/reelsClips.js";
import "../../reels.css";

export default function ReelsFeed() {
  const viewportRef = useRef(null);

  return (
    <section aria-label="Vertical video reels">
      <p>
        Demo video feed. Scroll vertically to change
        the active reel.
      </p>

      <div ref={viewportRef} className="reels-feed">
        {REELS_CLIPS.map((clip) => (
          <ReelCard
            key={clip._id}
            clip={clip}
            viewportRef={viewportRef}
          />
        ))}
      </div>
    </section>
  );
}
