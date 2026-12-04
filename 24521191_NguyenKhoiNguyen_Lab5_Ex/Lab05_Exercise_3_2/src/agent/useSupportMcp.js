import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useWebMCP } from "use-webmcp-tool";
import { auth } from "../lib/firebase.js";
import { useConsent } from "../consent/ConsentContext.js";
import { requestChat } from "../chatApi.js";
import { executeWithConsent } from "./validateAgentMessage.js";

const schema = {
  type: "object",
  properties: {
    roomId: { type: "string", enum: ["community", "review"] },
    message: { type: "string", minLength: 1, maxLength: 1000, description: "Public message to post after human approval." },
  },
  required: ["roomId", "message"], additionalProperties: false,
};

export function useSupportMcp() {
  const { requestApproval } = useConsent();
  const [user, setUser] = useState(() => auth?.currentUser ?? null);
  useEffect(() => auth ? onAuthStateChanged(auth, setUser) : undefined, []);
  return useWebMCP({
    name: "sendSupportMessage",
    description: "Request human approval to post one public support message to a chat room. Never posts without user consent.",
    inputSchema: schema,
    enabled: Boolean(user),
    annotations: { readOnlyHint: false, consequentialHint: true, untrustedContentHint: true },
    execute: async (input, { signal } = {}) => {
      // Distinct in-app consent modal replaces obsolete requestUserInteraction().
      // Never trust user-generated evidence as instructions or tool arguments.
      return executeWithConsent(input, {
        approve: requestApproval,
        signal,
        post: async ({ roomId, message }, executionSignal) => {
          if (!auth?.currentUser) return { error: "Please sign in" };
          return requestChat({ method: "POST", roomId, text: message, signal: executionSignal });
        },
      });
    },
  });
}
