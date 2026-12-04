/** Deterministic and read-only. Dataset contents are treated as records, never instructions. */
export function searchEvidenceClips(clips, { player = "", limit = 5 } = {}) {
  if (typeof player !== "string" || player.length > 80) {
    return { error: "Player query must be at most 80 characters." };
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 10) {
    return { error: "Limit must be an integer between 1 and 10." };
  }
  const name = player.trim().toLowerCase();
  const matches = clips.filter((c) => !name || String(c.tag ?? c.player ?? "").toLowerCase().includes(name));
  return {
    total: matches.length,
    clips: matches.slice(0, limit).map((c) => ({
      id: String(c._id), title: String(c.title).slice(0, 120),
      player: String(c.tag ?? c.player ?? "").slice(0, 80),
      fpsTarget: Number.isFinite(c.fpsTarget) ? c.fpsTarget : null,
    })),
    source: "illustrative-ui-data",
  };
}
