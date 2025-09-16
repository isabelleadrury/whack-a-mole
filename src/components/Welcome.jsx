import { useContext } from "react";
import GameContext from "../game/GameContext";

function Welcome() {
  const { start } = useContext(GameContext);
  return (
    <section className="welcome">
      <p>Welcome to Wack-A-Mole!</p>
      <p>Click the mole to score points before time runs out!</p>
      <button onClick={start}>Start Game</button>
    </section>
  );
}

export default Welcome;
