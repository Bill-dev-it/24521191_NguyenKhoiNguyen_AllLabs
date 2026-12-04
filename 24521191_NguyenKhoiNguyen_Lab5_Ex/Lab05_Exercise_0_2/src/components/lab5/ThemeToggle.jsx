import { memo } from "react";
import { useAppDispatch } from "../../context/useAppDispatch.js";

const ThemeToggle = memo(function ThemeToggle() {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      className="lab5-button"
      onClick={() => dispatch({ type: "TOGGLE_THEME" })}
      aria-label="Toggle color theme"
    >
      Toggle Theme
    </button>
  );
});

export default ThemeToggle;
