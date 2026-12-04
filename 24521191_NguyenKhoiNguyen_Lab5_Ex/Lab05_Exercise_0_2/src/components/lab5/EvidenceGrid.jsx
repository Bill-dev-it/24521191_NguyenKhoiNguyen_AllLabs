import { useMemo } from "react";

import { useAppState } from "../../context/useAppState.js";
import { useAppDispatch } from "../../context/useAppDispatch.js";
import { selectEvidencePage } from "../../state/selectEvidencePage.js";

import EvidenceCard from "./EvidenceCard.jsx";

const TAGS = ["all", "Himass", "TanVuu"];

export default function EvidenceGrid() {
  const {
    activeTab,
    evidenceList,
    filterTag,
    currentPage,
    pageSize,
  } = useAppState();

  const dispatch = useAppDispatch();

  const {
    filteredCount,
    totalPages,
    page,
    visibleItems,
  } = useMemo(
    () =>
      selectEvidencePage({
        evidenceList,
        filterTag,
        currentPage,
        pageSize,
      }),
    [evidenceList, filterTag, currentPage, pageSize]
  );

  if (activeTab !== "evidence") {
    return (
      <section className="lab5-card">
        <h2>Reels Workspace</h2>
        <p>
          Video playback will be implemented in
          Exercise 1.1. Select Evidence to inspect
          the paginated archive.
        </p>
      </section>
    );
  }

  return (
    <section
      className="lab5-card evidence-container"
      aria-labelledby="evidence-title"
    >
      <h2 id="evidence-title">Evidence Archive</h2>

      <p>
        Illustrative records for UI testing only.
        No actual video footage is included.
      </p>

      <div
        className="lab5-actions"
        role="group"
        aria-label="Filter by player"
      >
        {TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            className="lab5-button"
            aria-pressed={filterTag === tag}
            onClick={() =>
              dispatch({
                type: "SET_FILTER_TAG",
                payload: tag,
              })
            }
          >
            {tag === "all" ? "All Players" : tag}
          </button>
        ))}
      </div>

      <output className="lab5-status" aria-live="polite">
        Showing {visibleItems.length} of {filteredCount} clips.
        Page {page} of {totalPages}.
      </output>

      <div id="evidence-results" className="evidence-grid">
        {visibleItems.map((clip) => (
          <EvidenceCard key={clip._id} clip={clip} />
        ))}
      </div>

      {filteredCount === 0 && (
        <p role="status">
          No matching evidence records.
        </p>
      )}

      <nav
        className="evidence-pagination"
        aria-label="Evidence pagination"
      >
        <button
          type="button"
          className="lab5-button"
          disabled={page <= 1}
          aria-controls="evidence-results"
          onClick={() =>
            dispatch({
              type: "SET_PAGE",
              payload: page - 1,
            })
          }
        >
          Previous
        </button>

        <span aria-current="page">
          Page {page} / {totalPages}
        </span>

        <button
          type="button"
          className="lab5-button"
          disabled={page >= totalPages}
          aria-controls="evidence-results"
          onClick={() =>
            dispatch({
              type: "SET_PAGE",
              payload: page + 1,
            })
          }
        >
          Next
        </button>
      </nav>
    </section>
  );
}
