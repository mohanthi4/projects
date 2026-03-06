import { chunk } from "jsr:@std/collections/chunk";

const drawOnScreen = (x, y, character) => {
  let i = y;
  board[x][i] = character;
  return board.map((e) => e.join("")).join("\n");
};

const displayStages = (program) => {
  const board = program.map((x) =>
    x.map((y) => y.toString().padStart(8)).join("")
  ).join("\n\n");
  return board;
};

const snakeBoard = (program) => {
  const input = chunk(program, 10);
  return input.map((x, i) => i % 2 === 0 ? x : x.reverse());
};

function diceRolls() {
  return Math.ceil(Math.random() * 6);
}

const screenClear = () => {
  console.clear();
  console.log(displayStages(board));
  return board;
};

const dice = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

const main = () => {
  const board = screenClear();
  prompt(`${player}rolls the dice`);
  const movement = diceRolls();
  drawOnScreen(9, movement - 1, "😀");
  console.clear();
  console.log(`dice: ${dice[movement - 1]}`);
  console.log(displayStages(board));
  if (confirm("do you want to continue")) {
    main();
  }
};

const array = Array.from({ length: 100 }, (_, i) => 100 - i);
const board = snakeBoard(array);
const player = prompt("enter your name:");
main(player);
