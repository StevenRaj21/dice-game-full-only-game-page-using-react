import "../styles/Current.css";

const CurrentScore = (props) => (
  <>
    <div className="current-buttons">
      <p className="current-label">{props.currentContent}</p>
      <p className="current-value">{props.currentScore}</p>
    </div>
  </>
);

export default CurrentScore;
