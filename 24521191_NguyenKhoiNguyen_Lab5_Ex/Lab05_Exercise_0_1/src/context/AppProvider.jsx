import { useEffect, useReducer } from "react";
import {
  appReducer,
  initialState,
} from "../state/appReducer.js";

import {
  AppStateContext,
  AppDispatchContext,
} from "./appContexts.js";

export default function AppProvider({ children }) {
  const [state, dispatch] = useReducer(
    appReducer,
    initialState
  );

  // External DOM synchronization, not reducer logic
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}
