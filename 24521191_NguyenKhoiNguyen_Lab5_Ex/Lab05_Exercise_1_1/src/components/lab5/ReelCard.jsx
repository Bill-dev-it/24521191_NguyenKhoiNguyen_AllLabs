import { useEffect, useRef, useState } from "react";

export default function ReelCard({ clip, viewportRef }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackBlocked, setPlaybackBlocked] =
    useState(false);
  const [mediaError, setMediaError] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;

    if (!card || !video) return undefined;

    let disposed = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!entry.isIntersecting || reduceMotion) {
          video.pause();
          return;
        }

        video.play()
          .then(() => {
            if (disposed || !card.isConnected) {
              video.pause();
            }
          })
          .catch(() => {
            if (!disposed) setPlaybackBlocked(true);
          });
      },
      {
        root: viewportRef.current,
        threshold: 0.75,
      }
    );

    observer.observe(card);

    return () => {
      disposed = true;
      observer.disconnect();
      video.pause();
    };
  }, [viewportRef]);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (!video.paused) {
      video.pause();
      return;
    }

    try {
      await video.play();
      setPlaybackBlocked(false);
    } catch {
      setPlaybackBlocked(true);
    }
  }

  return (
    <article
      ref={cardRef}
      className="reel-slide"
      aria-label={`${clip.title}, ${clip.player}`}
    >
      <video
        ref={videoRef}
        className="reel-video"
        src={clip.videoUrl}
        muted={isMuted}
        playsInline
        preload="metadata"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setMediaError(true)}
        aria-label={clip.title}
      />

      <div className="reel-overlay">
        <p className="reel-ticker">
          DEMO TELEMETRY • TARGET 60 FPS •
          SAMPLE VIDEO
        </p>

        <h2>{clip.title}</h2>
        <p>Player: {clip.player}</p>

        <div
          className="reel-actions"
          role="group"
          aria-label={`Playback controls for ${clip.title}`}
        >
          <button
            type="button"
            aria-pressed={isPlaying}
            onClick={togglePlayback}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>

          <button
            type="button"
            aria-pressed={!isMuted}
            onClick={() => setIsMuted((value) => !value)}
          >
            {isMuted ? "Unmute" : "Mute"}
          </button>
        </div>

        {playbackBlocked && (
          <p role="status">
            Autoplay unavailable. Select Play to retry.
          </p>
        )}

        {mediaError && (
          <p role="alert">
            Video unavailable. Check the local media file.
          </p>
        )}
      </div>
    </article>
  );
}
