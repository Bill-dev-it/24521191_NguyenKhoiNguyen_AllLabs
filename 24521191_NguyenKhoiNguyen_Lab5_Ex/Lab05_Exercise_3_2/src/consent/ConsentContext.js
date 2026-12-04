import { createContext, useContext } from "react";
export const ConsentContext = createContext(null);
export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw Error("ConsentProvider missing");
  return ctx;
}
