import { useAppState } from "../../context/useAppState.js";
import { useAppDispatch } from "../../context/useAppDispatch.js";

export default function StateControls() {
  const { theme, activeTab, currentPage } = useAppState();
  const dispatch = useAppDispatch();

  return (
    <section className="lab5-card" aria-labelledby="state-title">
      <h2 id="state-title">Application State</h2>

      <dl className="lab5-metrics">
        <div>
          <dt>Theme</dt>
          <dd>{theme}</dd>
        </div>
        <div>
          <dt>Active View</dt>
          <dd>{activeTab}</dd>
        </div>
        <div>
          <dt>Page</dt>
          <dd>{currentPage}</dd>
        </div>
      </dl>

      <h3>View Selection</h3>
      <div className="lab5-actions" role="group" aria-label="Select view">
        {["reels", "evidence"].map((tab) => (
          <button
            key={tab}
            type="button"
            className="lab5-button"
            aria-pressed={activeTab === tab}
            onClick={() =>
              dispatch({
                type: "SET_ACTIVE_TAB",
                payload: tab,
              })
            }
          >
            {tab === "reels" ? "Reels" : "Evidence"}
          </button>
        ))}
      </div>

      <h3>Page State Demo</h3>
      <div className="lab5-actions">
        <button
          type="button"
          className="lab5-button"
          disabled={currentPage === 1}
          onClick={() =>
            dispatch({
              type: "SET_PAGE",
              payload: currentPage - 1,
            })
          }
        >
          Previous
        </button>

        <button
          type="button"
          className="lab5-button"
          onClick={() =>
            dispatch({
              type: "SET_PAGE",
              payload: currentPage + 1,
            })
          }
        >
          Next
        </button>
      </div>

      <output className="lab5-status" aria-live="polite">
        Current page: {currentPage}
      </output>
    </section>
  );
}
