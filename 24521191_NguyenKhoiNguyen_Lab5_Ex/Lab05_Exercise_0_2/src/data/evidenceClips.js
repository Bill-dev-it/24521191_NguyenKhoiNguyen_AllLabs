const players = ["Himass", "TanVuu"];

const stages = [
  "Sample review",
  "Sample practice",
  "Sample session",
];

export const EVIDENCE_CLIPS = Array.from(
  { length: 14 },
  (_, index) => ({
    _id: `sample-${String(index + 1).padStart(3, "0")}`,
    title: `Demo clip ${String(index + 1).padStart(2, "0")}`,
    tag: players[index % players.length],
    stage: stages[index % stages.length],
    fpsTarget: 60,
  })
);
