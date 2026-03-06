import { input } from "@inquirer/prompts";
export const BOARD_WIDTH = 10;
export const WIN_POSITION = 100;
export const SNAKE_JUMPS = { 18: 2, 98: 10, 55: 33, 74: 20, 90: 25, 85: 40 };
export const LADDER_JUMPS = { 3: 16, 15: 25, 27: 49, 31: 72, 75: 95, 64: 88 };

const getPlayerDetails = () => {
  return {
    name: prompt("enter player name: "),
    token: prompt("enter player token: "),
    position: 0,
  };
};

const playersInformation = async () => {
  const playerData = [];
  // const totalPlayers = prompt("how many players are playing (minimum = 1): ");
  const totalPlayers = await input({
    message: "enter number of players:",
    default: 1,
  });
  console.log(totalPlayers);
  for (let index = 0; index < totalPlayers; index++) {
    playerData.push(getPlayerDetails());
  }
  return playerData;
};

const createBoard = () => Array.from({ length: 100 }, (_, i) => i + 1);

export const gameData = async () => {
  const players = await playersInformation();
  return {
    board: createBoard(),
    players,
    currentPlayer: players[0],
    state: 1,
  };
};
