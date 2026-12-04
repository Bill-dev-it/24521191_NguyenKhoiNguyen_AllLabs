import { EVIDENCE_CLIPS } from "../data/evidenceClips.js";

export const initialState = {
  theme: "dark",
  activeTab: "reels",
  activeRoom: "community",
  evidenceList: EVIDENCE_CLIPS,
  filterTag: "all",
  currentPage: 1,
  pageSize: 6,
};

export function appReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        theme:
          state.theme === "dark"
            ? "light"
            : "dark",
      };

    case "SET_ACTIVE_TAB":
      if (!["reels", "evidence"].includes(action.payload)) {
        return state;
      }

      return action.payload === state.activeTab
        ? state
        : { ...state, activeTab: action.payload };

    case "SET_PAGE":
      if (
        !Number.isInteger(action.payload) ||
        action.payload < 1
      ) {
        return state;
      }

      return action.payload === state.currentPage
        ? state
        : { ...state, currentPage: action.payload };

    case "SET_FILTER_TAG":
      if (
        !["all", "Himass", "TanVuu"].includes(action.payload) ||
        action.payload === state.filterTag
      ) {
        return state;
      }

      return {
        ...state,
        filterTag: action.payload,
        currentPage: 1,
      };

    default:
      return state;
  }
}
