import { chunk } from "jsr:@std/collections/chunk";
import { BOARD_WIDTH, pointer, TOTAL_POINTS } from "./data.js";

export const paintPositions = (x, y, color) =>
  console.log(`\x1B[${y};${x}H\x1B[${color}m \x1B[0m`);

export const conclude = (msg) => {
  console.log(`\x1B[2J \x1B[5;10H ${msg}`);
};

const createBoard = () => Array.from({ length: TOTAL_POINTS }, () => "");

const createBoardGrid = (board) => {
  const rows = chunk([...board], BOARD_WIDTH);
  return rows;
};

const boardState = (board) => {
  return board.map((x) => x.join(`${pointer}`))
    .join(`${pointer}\n`) + `${pointer}`;
};

export const displayBoard = () => {
  const board = createBoard();
  const finalBoard = createBoardGrid(board);
  console.log(boardState(finalBoard));
};
