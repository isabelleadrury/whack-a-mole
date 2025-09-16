import { useContext } from "react";
import GameContext from "../game/GameContext";
import Hole from "./Hole";

function HoleField() {
  const { holes } = useContext(GameContext);

  return (
    <ul className="field">
      {holes.map((hasMole, index) => (
        <Hole key={index} hasMole={hasMole} />
      ))}
    </ul>
  );
}

export default HoleField;
