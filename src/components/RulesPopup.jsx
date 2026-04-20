import "../styles/RulesPopup.css";

const RulesPopup = ({ show, onClose }) => {
  if (!show) return null;
  // ({ show, onClose, onStart })
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Game Rules</h2>

        <ol>
          <li>Each player rolls the dice during their turn.</li>
          <li>Dice value adds to CURRENT score.</li>
          <li>
            If dice = <b>1</b>, score resets and turn switches.
          </li>
          <li>HOLD saves score to total, & switch the game to other player.</li>
          <li>
            Default target score = <b>100</b>.
          </li>
          <li>
            You can set your own target score in Set Target Score input field.
          </li>
          <li>First player reaching target wins.</li>
          <li>You can edit Player name by using Edit Player Name Button.</li>
        </ol>

        {/* Normal Mode */}

        <h3>Normal Mode</h3>
        <ol>
          <li>If dice = 1 → current score becomes 0</li>
          <li>Turn switches to the other player</li>
          <li>Safe and beginner-friendly gameplay</li>
        </ol>

        {/* Hard Mode */}

        <h3>Hard Mode</h3>

        <ol>
          <li>If dice = 1 or 6 → current score becomes 0</li>
          <li>Player loses 5 points from total score</li>
          <li>Turn switches to the other player</li>
          <li>High risk, high difficulty gameplay</li>
        </ol>

        <div className="modal-buttons">
          {/* <button onClick={onStart}>Start Game</button> */}
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default RulesPopup;
