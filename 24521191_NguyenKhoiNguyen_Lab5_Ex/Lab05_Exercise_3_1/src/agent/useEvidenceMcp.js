import { useWebMCP } from "use-webmcp-tool";
import { EVIDENCE_CLIPS } from "../data/evidenceClips.js";
import { searchEvidenceClips } from "./searchEvidence.js";

const schema = {
  type: "object",
  properties: {
    player: { type: "string", maxLength: 80, description: "Player label to search; empty matches all." },
    limit: { type: "integer", minimum: 1, maximum: 10, default: 5 },
  },
  additionalProperties: false,
};

export function useEvidenceMcp() {
  return useWebMCP({
    name: "searchEvidenceClips",
    description: "Read the sample clip archive filtered by player. Results are illustrative, not verified telemetry.",
    inputSchema: schema,
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    execute: ({ player = "", limit = 5 } = {}) => searchEvidenceClips(EVIDENCE_CLIPS, { player, limit }),
  });
}
