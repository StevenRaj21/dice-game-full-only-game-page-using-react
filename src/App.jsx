import "./index.css";
import "./styles/App.css";
import DefaultButtons from "./components/Buttons";
import Players from "./components/PlayersName";
import CurrentScore from "./components/Current";
import Dice from "./components/Dice";
import dice1 from "./assets/images/dice-1.png";
import { InputField } from "./components/InputField";

const App = () => {
  return (
    <>
      <div className="game-container">
        <DefaultButtons
          mybutton={<button className="new-game-btn">NEW GAME</button>}
        />

        <div className="player-Headers">
          <Players playerNames="PLAYER 1" playerScore="0" />
          <Players playerNames="PLAYER 2" playerScore="0" />
        </div>

        <div className="dice-container">
          <Dice diceImage={dice1} />
          <Dice diceImage={dice1} />
        </div>

        <div className="playing-buttons">
          <DefaultButtons mybutton={<button>ROLL DICE</button>} />
          <DefaultButtons mybutton={<button>HOLD</button>} />
        </div>

        <div className="current-buttons-card">
          <CurrentScore currentContent="CURRENT" currentScore="0" />
          <CurrentScore currentContent="CURRENT" currentScore="0" />
        </div>

        <div className="set-Buttons">
          <DefaultButtons mybutton={<button>Normal Mode</button>} />
          <DefaultButtons mybutton={<button>Hard Mode</button>} />

          <div className="bottom-btns-input">
            <InputField
              inputField={
                <input
                  type="number"
                  placeholder="Set Target Score"
                  className="target-input"
                />
              }
            />
          </div>

          <DefaultButtons mybutton={<button>Rules</button>} />
          <DefaultButtons mybutton={<button>Edit Player Name</button>} />
        </div>
      </div>
    </>
  );
};

export default App;
