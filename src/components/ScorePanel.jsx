import { useContext } from "react";
import GameContext from "../game/GameContext";

function ScorePanel() {
  const { score, time, stop } = useContext(GameContext);

  return (
    <div className="scoreboard">
      <div className="chip score">
        Score <strong>{score}</strong>
      </div>
      <div className="chip timer">
        Time <strong>{time}</strong>
      </div>
      <button onClick={stop} className="btn btn-secondary">
        {" "}
        Restart
      </button>
    </div>
  );
}

export default ScorePanel;
