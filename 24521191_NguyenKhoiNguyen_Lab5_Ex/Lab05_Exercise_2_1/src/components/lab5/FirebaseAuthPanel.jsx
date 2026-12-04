import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, firebaseConfigured, googleProvider } from "../../lib/firebase.js";

export default function FirebaseAuthPanel() {
  const [user, setUser] = useState(() => auth?.currentUser ?? null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, setUser, () => setError("Authentication state unavailable."));
  }, []);

  async function handleSignIn() {
    if (!auth || !googleProvider || pending) return;
    setPending(true);
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setError(err.code === "auth/popup-closed-by-user" ? "Sign-in canceled." : `Sign-in failed: ${err.code ?? "unknown"}`);
    } finally {
      setPending(false);
    }
  }

  async function handleSignOut() {
    if (!auth || pending) return;
    setPending(true);
    setError("");
    try {
      await signOut(auth);
    } catch (err) {
      setError(`Sign-out failed: ${err.code ?? "unknown"}`);
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="chat-panel" aria-labelledby="auth-title">
      <h2 id="auth-title">Firebase Authentication</h2>
      {!firebaseConfigured ? (
        <p role="status">Firebase is not configured. Add your own Firebase Web App settings to .env (see .env.example).</p>
      ) : user ? (
        <>
          <p>Signed in as <strong>{user.displayName || user.email || "Firebase user"}</strong>.</p>
          <button className="chat-button" type="button" onClick={handleSignOut} disabled={pending}>Sign out</button>
        </>
      ) : (
        <button className="chat-button" type="button" onClick={handleSignIn} disabled={pending}>
          {pending ? "Signing in…" : "Sign in with Google"}
        </button>
      )}
      {error && <p className="chat-error" role="alert">{error}</p>}
    </section>
  );
}
