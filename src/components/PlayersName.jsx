import "../styles/PlayersName.css"

const Players = (props) => (
  <>
    <div>
      <div>
        <h1>{props.playerNames}</h1>
      </div>
      <div>
        <p>{props.playerScore}</p>
      </div>
    </div>
  </>
);

export default Players;
