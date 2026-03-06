import { gameData } from "./data/data.js";
import { startGame } from "./snakes.js";

const main = async () => {
  const gameState = await gameData();
  startGame(gameState);
};

main();
