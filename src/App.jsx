import { useState } from "react";
import "./index.css";
import "./styles/App.css";
import "./styles/GamePage.css";

import DefaultButtons from "./components/Buttons";
import Players from "./components/PlayersName";
import CurrentScore from "./components/Current";
import { InputField } from "./components/InputField";
import DiceImage from "./components/DiceImage";
import RulesPopup from "./components/RulesPopup";
import WinnerPopup from "./components/WinnerPopup";
import EditPlayerPopup from "./components/EditPlayerPopup";
import DarkModeToggle from "./components/DarkModeToggle";

const App = () => {
  // Default Names
  const DEFAULT_PLAYER1 = "PLAYER 1";
  const DEFAULT_PLAYER2 = "PLAYER 2";

  // Dice
  const [player1DiceValue, setPlayer1DiceValue] = useState(1);
  const [player2DiceValue, setPlayer2DiceValue] = useState(1);

  // Scores
  const [currentScore, setCurrentScore] = useState(0);
  const [player1TotalScore, setPlayer1TotalScore] = useState(0);
  const [player2TotalScore, setPlayer2TotalScore] = useState(0);

  // Player
  const [activePlayer, setActivePlayer] = useState(1);

  // Target
  const [targetScoreInput, setTargetScoreInput] = useState("");

  // Winner
  const [winnerName, setWinnerName] = useState(null);

  // Theme + Mode
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isNormalMode, setIsNormalMode] = useState(true);

  // Popups
  const [isRulesVisible, setIsRulesVisible] = useState(false);
  const [isEditPopupVisible, setIsEditPopupVisible] = useState(false);

  // Player Names
  const [player1Name, setPlayer1Name] = useState(DEFAULT_PLAYER1);
  const [player2Name, setPlayer2Name] = useState(DEFAULT_PLAYER2);

  const finalTargetScore =
    Number(targetScoreInput) > 0 ? Number(targetScoreInput) : 100;

  // Roll Dice
  const rollDice = () => {
    if (winnerName) return;

    const randomDiceValue = Math.ceil(Math.random() * 6);

    // Set dice image
    if (activePlayer === 1) {
      setPlayer1DiceValue(randomDiceValue);
    } else {
      setPlayer2DiceValue(randomDiceValue);
    }

    if (isNormalMode) {
      // NORMAL MODE
      if (randomDiceValue === 1) {
        setCurrentScore(0);
        setActivePlayer((player) => (player === 1 ? 2 : 1));
      } else {
        setCurrentScore((score) => score + randomDiceValue);
      }
    } else {
      // HARD MODE

      // Fail condition: 1 or 6
      if (randomDiceValue === 1 || randomDiceValue === 6) {
        setCurrentScore(0);

        // subtract 5 from total score
        if (activePlayer === 1) {
          setPlayer1TotalScore((prev) => Math.max(0, prev - 5));
        } else {
          setPlayer2TotalScore((prev) => Math.max(0, prev - 5));
        }

        // switch player
        setActivePlayer((player) => (player === 1 ? 2 : 1));
      } else {
        // exact value add (NO -1)
        setCurrentScore((score) => score + randomDiceValue);
      }
    }
  };

  // Hold
  const holdDice = () => {
    if (winnerName) return;

    if (activePlayer === 1) {
      const newScore = player1TotalScore + currentScore;
      setPlayer1TotalScore(newScore);
      if (newScore >= finalTargetScore) setWinnerName(player1Name);
    } else {
      const newScore = player2TotalScore + currentScore;
      setPlayer2TotalScore(newScore);
      if (newScore >= finalTargetScore) setWinnerName(player2Name);
    }

    setCurrentScore(0);
    setActivePlayer((player) => (player === 1 ? 2 : 1));
  };

  // New Game
  const startNewGame = () => {
    setCurrentScore(0);
    setPlayer1TotalScore(0);
    setPlayer2TotalScore(0);
    setPlayer1DiceValue(1);
    setPlayer2DiceValue(1);
    setActivePlayer(1);
    setWinnerName(null);
    setTargetScoreInput("");

    // Reset player names
    setPlayer1Name(DEFAULT_PLAYER1);
    setPlayer2Name(DEFAULT_PLAYER2);
  };

  // Theme
  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Mode
  const toggleGameMode = () => {
    setIsNormalMode((prev) => !prev);
  };

  // Save Names
  const handleSavePlayerNames = (name1, name2) => {
    setPlayer1Name(name1);
    setPlayer2Name(name2);
  };

  return (
    <div className={`page ${isDarkMode ? "dark" : "light"}`}>
      <div
        className={`game-container ${
          activePlayer === 1 ? "player1-active" : "player2-active"
        }`}
      >
        {/* NEW GAME */}
        <DefaultButtons
          text="NEW GAME"
          className="new-game-btn"
          onClick={startNewGame}
        />

        {/* PLAYERS */}
        <div className="player-Headers">
          <Players playerNames={player1Name} playerScore={player1TotalScore} />
          <Players playerNames={player2Name} playerScore={player2TotalScore} />
        </div>

        {/* DICE */}
        <div className="dice-container">
          <DiceImage randomNumber={player1DiceValue} />
          <DiceImage randomNumber={player2DiceValue} />
        </div>

        {/* CONTROLS */}
        <div className="playing-buttons">
          <DefaultButtons text="ROLL DICE" onClick={rollDice} />
          <DefaultButtons text="HOLD" onClick={holdDice} />
        </div>

        {/* CURRENT SCORE */}
        <div className="current-buttons-card">
          <CurrentScore
            currentContent="CURRENT"
            currentScore={activePlayer === 1 ? currentScore : 0}
          />
          <CurrentScore
            currentContent="CURRENT"
            currentScore={activePlayer === 2 ? currentScore : 0}
          />
        </div>

        {/* SETTINGS */}

        <div className="set-Buttons">
          <DefaultButtons
            text={isDarkMode ? "Light Mode" : "Dark Mode"}
            onClick={toggleTheme}
          />

          <DefaultButtons
            text={isNormalMode ? "Hard Mode" : "Normal Mode"}
            onClick={toggleGameMode}
          />

          <InputField
            inputField={
              <input
                type="number"
                placeholder="Set Target Score"
                className="target-input"
                value={targetScoreInput}
                onChange={(e) => setTargetScoreInput(e.target.value)}
              />
            }
          />

          <DefaultButtons
            text="Rules"
            onClick={() => setIsRulesVisible(true)}
          />

          <DefaultButtons
            text="Edit Player Name"
            onClick={() => setIsEditPopupVisible(true)}
          />

          <RulesPopup
            show={isRulesVisible}
            onClose={() => setIsRulesVisible(false)}
          />
        </div>

        {/* LOGOUT */}
        <DefaultButtons text="Logout" className="new-game-btn" />

        {/* WINNER */}
        <WinnerPopup
          winner={winnerName}
          winnerScore={
            winnerName === player1Name ? player1TotalScore : player2TotalScore
          }
          onRestart={startNewGame}
        />
      </div>

      {/* EDIT POPUP */}
      <EditPlayerPopup
        show={isEditPopupVisible}
        onClose={() => setIsEditPopupVisible(false)}
        player1Name={player1Name}
        player2Name={player2Name}
        onSave={handleSavePlayerNames}
      />
    </div>
  );
};

export default App;
