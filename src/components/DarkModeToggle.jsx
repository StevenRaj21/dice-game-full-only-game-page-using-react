import "../styles/Buttons.css";
import "../styles/GamePage.css";

const DarkModeToggle = ({ darkMode, isNormalMode, toggleTheme, toggleGameMode }) => {
  return (
    <button
      className="dark-toggle-btn"
      onClick={() => {
        toggleTheme();
        toggleGameMode();
      }}
    >
      {darkMode
        ? isNormalMode
          ? "Light + Hard Mode"
          : "Light + Normal Mode"
        : isNormalMode
        ? "Dark + Hard Mode"
        : "Dark + Normal Mode"}
    </button>
  );
};

export default DarkModeToggle;