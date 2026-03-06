import { chunk } from "jsr:@std/collections/chunk";

const BOARD_WIDTH = 4;
const WIN_POSITION = 16;
const SNAKE_JUMPS = { 8: 2, 13: 11 };
const LADDER_JUMPS = { 3: 6, 7: 15 };

const playerInfo = (playerData) => {
  console.log("%c\t\tPLAYER DETAILS:", "color:blue");
  for (let index = 0; index < playerData.length; index++) {
    console.log(`  ${playerData[index].name} : ${playerData[index].token}`);
  }
  console.log();
};

const gameInfo = () => {
  console.log("%c\t\tSNAKES AND LADDERS :\n", "color:yellow");
  console.log("%c 🐍 : 8 -> 2 , 13 -> 11\n ", "color:red");
  console.log("%c 🪜 : 3 -> 6 , 7 -> 15 \n", "color:green");
};

const playerCheck = (row, player1, player2) =>
  (row === player2.token) ? (player2.token + player1.token) : player1.token;

const placeToken = (row, playerData) => {
  const rowCopy = [...row];

  playerData.forEach((player) => {
    if (rowCopy.includes(player.position)) {
      const index = rowCopy.indexOf(player.position);
      let player2 = 0;
      if (player2 < playerData.length) {
        row[index] = playerCheck(
          row[index],
          player,
          playerData[player2],
        );
      }
    }
  });
};

const formatBoard = (board, playerData) => {
  const rows = chunk([...board].reverse(), BOARD_WIDTH);

  return rows.map((row, i) => {
    placeToken(row, playerData);
    return i % 2 ? row.reverse() : row;
  });
};

const special = (row) => {
  if (SNAKE_JUMPS[row]) {
    return `🐍${row}`;
  }
  if (LADDER_JUMPS[row]) {
    return `🪜${row}`;
  }
 
  return row;
};

const boardState = (program) => {
  return program.map((x) =>
    x.map((y) => {
      const element = special(y);
      return element.toString().padStart(8);
    }).join("")
  )
    .join("\n\n");
};

const dispalyGameBoard = (elements, playerData) => {
  console.clear();
  gameInfo();
  playerInfo(playerData);
  const final = formatBoard(elements, playerData);
  console.log(boardState(final));
};

const move = (step) => {
  let newStep = SNAKE_JUMPS[step] || LADDER_JUMPS[step] || step;
  const symbol = newStep > step ? "🪜" : (newStep === step) ? "🏃‍♂️‍➡️" : "🐍";
  console.log(`\n${symbol} ${step} -> ${newStep}`);
  return newStep;
};

const movement = (diceValue, board, previousStep = 0) => {
  let currentStep = diceValue + previousStep;
  if (currentStep > board.length) {
    console.log("\n❗️invalid move");
    return previousStep;
  }

  return move(currentStep);
};

const handleDiceRoll = (playerName) => {
  prompt(`\n${playerName} roll the dice:`);
  const steps = Math.ceil(Math.random() * 6);
  console.log(`\ndice rolled 🎲 - ${steps}`);
  return steps;
};

const startGame = ({ board, currentPlayer, players, state }) => {
  dispalyGameBoard(board, players);

  const diceValue = handleDiceRoll(currentPlayer.name);
  currentPlayer.position = movement(diceValue, board, currentPlayer.position);
  prompt(`${currentPlayer.name} moved to  ${currentPlayer.position}`);

  if (currentPlayer.position === WIN_POSITION) {
    dispalyGameBoard(board, players);
    console.log(`\n${currentPlayer.name} win 🏆 match `);
    return "game completed";
  }

  const index = state++ % players.length;
  currentPlayer = players[index];
  return startGame({ board, currentPlayer, players, state });
};

const getPlayerDetails = () => {
  return {
    name: prompt("enter player name: "),
    token: prompt("enter player token: "),
    position: 0,
  };
};

const playersInformation = () => {
  const playerData = [];
  const totalPlayers = prompt("how many players are playing (minimum = 1): ");

  for (let index = 0; index < totalPlayers; index++) {
    playerData.push(getPlayerDetails());
  }
  return playerData;
};

const createBoard = () => Array.from({ length: 16 }, (_, i) => i + 1);

const gameData = () => {
  const players = playersInformation();
  return {
    board: createBoard(),
    players,
    currentPlayer: players[0],
    state: 1,
  };
};

const main = () => {
  const gameState = gameData();
  startGame(gameState);
};

main();
