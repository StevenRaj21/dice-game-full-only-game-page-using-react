import "../styles/WinnerPopup.css";

const WinnerPopup = ({ winner, winnerScore, onRestart }) => {
  if (!winner) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <h1>
          Hey... congrats 🏆 {winner} Won..! <br />
          the game with score {winnerScore}
        </h1>

        <div className="popup-buttons">
          <button onClick={onRestart}>🔄 Play Again</button>
          <button>🏠 Home</button>
        </div>
      </div>
    </div>
  );
};

export default WinnerPopup;