import { ShieldCheck } from "lucide-react";
import { useSupportMcp } from "../../agent/useSupportMcp.js";

export default function SupportAgentTools() {
  const { supported, registered, error } = useSupportMcp();
  return (
    <section className="agent-panel" aria-labelledby="support-agent-title">
      <h2 id="support-agent-title"><ShieldCheck aria-hidden="true" size={22} /> sendSupportMessage — Requires consent</h2>
      <p role="status">{!supported ? "WebMCP unavailable" : registered ? "Ready (requires approval)" : "Sign in to register tool"}</p>
      {error && <p role="alert">Tool registration error: {error.message}</p>}
      <p>Every agent-initiated message displays a native confirmation dialog. Cancel prevents the request.</p>
    </section>
  );
}
