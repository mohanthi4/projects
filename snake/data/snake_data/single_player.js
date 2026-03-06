import { chunk } from "jsr:@std/collections/chunk";

const BOARD_WIDTH = 4;
const WIN_POSITION = 16;
const SNAKE_JUMPS = { 8: 2, 13: 11 };
const LADDER_JUMPS = { 3: 6, 7: 15 };
const SPECIAL_STEPS = [8, 13, 3, 7];

const gameInfo = () => {
  console.log("%c\t\tSNAKES AND LADDERS :\n", "color:yellow");
  console.log("%c 🐍 : 8 -> 2 , 13 -> 11\n ", "color:red");
  console.log("%c 🪜 : 3 -> 6 , 7 -> 15 \n\n", "color:green");
};

const formatBoard = (board) => {
  const rows = chunk([...board].reverse(), BOARD_WIDTH);
  return rows.map((row, i) => i % 2 ? row.reverse() : row);
};

const boardState = (program) =>
  program.map((x) => x.map((y) => y.toString().padStart(8)).join("")).join(
    "\n\n",
  );

const dispalyGameBoard = (elements) => {
  console.clear();
  gameInfo();
  const final = formatBoard(elements);
  console.log(boardState(final));
};

const checkStep = (step) => {
  let newStep = step;
  if (SPECIAL_STEPS.includes(step)) {
    newStep = SNAKE_JUMPS[step] || LADDER_JUMPS[step];
    const symbol = newStep > step ? "🪜" : "🐍";
    console.log(`${symbol} ${step} -> ${newStep}`);
  }
  return newStep;
};

const movement = (diceValue, token, board, previousStep = 0) => {
  let currentStep = diceValue + previousStep;

  if (currentStep > board.length || !(board.includes(currentStep))) {
    console.log("❗️invalid move");
    return previousStep;
  }

  currentStep = checkStep(currentStep);

  board[currentStep - 1] = token;
  if (previousStep !== 0 && previousStep !== currentStep) {
    board[previousStep - 1] = previousStep;
  }
  return currentStep;
};

const rollDice = () => Math.ceil(Math.random() * 6);

const handleDiceRoll = () => {
  prompt("roll the dice:");
  const steps = rollDice();
  console.log(`dice rolled 🎲 - ${steps}`);
  return steps;
};

const startGame = (board, player) => {
  let playerPosition = 0;

  while (playerPosition !== WIN_POSITION) {
    dispalyGameBoard(board);
    const diceValue = handleDiceRoll();
    playerPosition = movement(diceValue, "*", board, playerPosition);
    prompt(`${player} moved to  ${playerPosition}`);
  }

  dispalyGameBoard(board);
  console.log(`${player} win 🏆 match `);
};

const player = prompt("enter player name:");
const boardElements = Array.from({ length: 16 }, (_, i) => i + 1);
startGame(boardElements, player);
