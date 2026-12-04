import { getApps, initializeApp, applicationDefault } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

export function createFirebaseVerifier() {
  // Auth is server-only. Do not pass credentials to VITE_* variables.
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) return null;
  const app = getApps().find((a) => a.name === "lab05-api") ?? initializeApp({
    credential: applicationDefault(),
    projectId,
  }, "lab05-api");
  return (idToken) => getAuth(app).verifyIdToken(idToken, true);
}

export function createRequireFirebase(verifyToken) {
  return async function requireFirebase(req, res, next) {
    const match = /^Bearer ([^\s]+)$/.exec(req.get("authorization") ?? "");
    if (!match) return res.status(401).json({ error: "Bearer token required" });
    if (!verifyToken) return res.status(503).json({ error: "Firebase Admin is not configured" });
    try {
      const claims = await verifyToken(match[1]);
      if (!claims?.uid) return res.status(401).json({ error: "Invalid token" });
      req.authUser = { uid: claims.uid, name: claims.name || claims.email || "Firebase user" };
      next();
    } catch {
      return res.status(401).json({ error: "Invalid or expired Firebase token" });
    }
  };
}
