import {
  anchors,
  BOARD_WIDTH,
  color,
  GRID,
  message,
  pointer,
  POINTS,
  TOTAL_POINTS,
} from "../data/input.js";
import { chunk } from "jsr:@std/collections/chunk";

export const sleep = (time) => {
  return new Promise((resolve) => setTimeout(resolve, time));
};

export const enableSetRaw = () => Deno.stdin.setRaw(true, { cbreak: true });

export const disableSetRaw = () => Deno.stdin.setRaw(false);

export const activateMouse = () => {
  const mouseEnable = "\x1b[?1002h";
  console.log(mouseEnable);
};

export const deactivateMouse = () => {
  const mouseEnable = "\x1b[?1002l";
  console.log(mouseEnable);
};

// create Board
export const createBoardElements = () =>
  Array.from({ length: TOTAL_POINTS }, () => "");

export const createGridBoard = (board) => {
  const rows = chunk([...board], BOARD_WIDTH);
  return rows;
};

// drawing board
const boardState = (board) => {
  return board.map((x) => x.join(`${pointer}`))
    .join(`${pointer}\n`) + `${pointer}`;
};

export const drawBoard = (board) => {
  console.log(boardState(board));
};

//drawing anchor
export const drawPoint = (point, color) =>
  console.log(`\x1B[${point.y};${point.x}H\x1B[${color}m \x1B[0m`);

export const drawAnchors = () => {
  drawPoint(anchors[0], color.anchor);
  drawPoint(anchors[1], color.anchor);
};

// get valid start point
export const isAnchorPoint = (element, point) =>
  element.x === point.x && element.y === point.y;

export const isValidStart = (point) => {
  const checkPointInAnchors = anchors.find((anchor) =>
    isAnchorPoint(anchor, point)
  );
  anchors.find((e) => e.x !== 1 && e.y !== 2);
  if (checkPointInAnchors) {
    return true;
  }
  return false;
};

export const parseValue = (value) => {
  const [x, y] = value.slice(4, 6);
  const [positionX, positionY] = [x - 32, y - 32];
  return { x: positionX, y: positionY };
};

const getParsedData = async () => {
  const reader = Deno.stdin.readable.getReader();
  const { value, done } = await reader.read();
  if (done) {
    return;
  }
  reader.releaseLock();
  // console.log(parseValue(value))
  return parseValue(value);
};

export const getValidStart = async (parsedData = getParsedData) => {
  const point = await parsedData();
  if (isValidStart(point)) {
    return point;
  }
  return await getValidStart();
};

export const getEndPoint = (startPoint) =>
  anchors.find((position) =>
    position.x !== startPoint.x && position.y !== startPoint.y
  );

// play game :

const right = (pX, pY, x, y) => pX + 1 === x && pY === y;
const left = (pX, pY, x, y) => pX - 1 === x && pY === y;
const up = (pX, pY, x, y) => pX === x && pY - 1 === y;
const down = (pX, pY, x, y) => pX === x && pY + 1 === y;

const isValidNeighbour = (playerMoves, x, y) => {
  const previous = playerMoves[playerMoves.length - 1];
  let status;
  const directions = {
    "R": right,
    "L": left,
    "U": up,
    "D": down,
  };
  for (const r in directions) {
    status = directions[r](previous.x, previous.y, x, y);
    if (status) {
      return status;
    }
  }
  return status;
};

const checkPoint = (element, x, y) => element.x === x && element.y === y;
export const isEndPoint = (element, x, y) => element.x === x && element.y === y;

const checkValidMove = (moves, x, y) => moves.find((e) => checkPoint(e, x, y));

export const playGame = async (playerMoves, endPoint) => {
  const point = await getParsedData();
  let status = false;

  if (checkValidMove(GRID, point.x, point.y)) {
    if (isValidNeighbour(playerMoves, point.x, point.y)) {
      status = true;
    }
  }

  return { status, point };
};

export const showError = (msg) => {
  console.log(`\x1B[10;4H ${msg}`);
};

export const conclude = (msg) => {
  console.log(`\x1B[2J \x1B[5;10H ${msg}`);
};

const checkWinPosition = (playerMoves) => {
  for (const d of POINTS) {
    const check = checkValidMove(playerMoves, d.x, d.y);
    if (!check) {
      return;
    }
  }
  return 1;
};

export const gameOver = (playerMoves) => {
  const status = checkWinPosition(playerMoves);
  if (status) {
    conclude(message.win);
    return;
  }
  conclude(message.loss);
};
