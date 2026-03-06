import { conclude, displayBoard, paintPositions } from "./display.js";
import { anchors, color, GRID, message, POINTS } from "./data/input.js";

const activateMouse = async () => {
  Deno.stdin.setRaw(true, { cbreak: true });
  const mouseEnable = "\x1b[?1002h";
  console.log(mouseEnable);
};

const sleep = (time) => {
  return new Promise((resolve) => setTimeout(resolve, time));
};

const positionCheck = (element, x, y) => element.x === x && element.y === y;

const checkValidMove = (moves, x, y) =>
  moves.find((e) => positionCheck(e, x, y));

const checkWinPosition = (playerMoves) => {
  console.log(POINTS);
  for (const d of POINTS) {
    const check = checkValidMove(playerMoves, d.x, d.y);
    if (!check) {
      return;
    }
  }
  return 1;
};

const gameOver = (playerMoves) => {
  const status = checkWinPosition(playerMoves);
  if (status) {
    conclude(message.win);
    return;
  }
  conclude(message.loss);
};

const getData = async () => {
  const reader = Deno.stdin.readable.getReader();
  const { value, done } = await reader.read();
  if (done) {
    return;
  }
  const [x, y] = value.slice(4, 6);
  const [positionX, positionY] = [x - 32, y - 32];
  reader.releaseLock();
  return { positionX, positionY };
};

const right = (pX, pY, x, y) => pX + 1 === x && pY === y;
const left = (pX, pY, x, y) => pX - 1 === x && pY === y;
const up = (pX, pY, x, y) => pX === x && pY - 1 === y;
const down = (pX, pY, x, y) => pX === x && pY + 1 === y;

const validNeighbour = (playerMoves, x, y) => {
  const previous = playerMoves[playerMoves.length - 1];
  let status;
  const e = {
    "R": right,
    "L": left,
    "U": up,
    "D": down,
  };
  for (const r in e) {
    status = e[r](previous.x, previous.y, x, y);
    if (status) {
      return status;
    }
  }
  return status;
};

const moveValidation = async (positionX, positionY, playerMoves) => {
  if (checkValidMove(GRID, positionX, positionY)) {
    const status = validNeighbour(playerMoves, positionX, positionY);
    // console.log(status);
    if (status === false) {
      console.log(`\x1B[5;10H not vaild`);
      await sleep(200);
      // return;
    }
    return status;
  }
};

const connectPoints = async (endPosition, playerMoves) => {
  // console.log(playerMoves);
  const { positionX, positionY } = await getData();
  const status = await moveValidation(positionX, positionY, playerMoves);
  if (status) {
    // if (checkValidMove(GRID, positionX, positionY)) {
    playerMoves.push({ x: positionX, y: positionY });
    paintPositions(positionX, positionY, color.point);
    if (positionCheck(endPosition, positionX, positionY)) {
      gameOver(playerMoves);
      return;
    }
  }
  // console.log({ playerMoves });
  connectPoints(endPosition, playerMoves);
};

const isValidStart = async (positionX, positionY) => {
  const start = checkValidMove(anchors, positionX, positionY);
  if (start === undefined) {
    conclude(message.invalid);
    await sleep(200);
    return;
  }
  const endPosition = start === anchors[0] ? anchors[1] : anchors[0];
  return endPosition;
};

const initialStep = async (playerMoves) => {
  // should return the starting position by user.
  const { positionX, positionY } = await getData();
  let status = false;
  const position = await isValidStart(positionX, positionY);
  if (position) {
    status = true;
    playerMoves.push({ x: positionX, y: positionY });
    paintPositions(positionX, positionY, color.point);
  }
  return { data: playerMoves, end: position, status };
};

const gameBegins = async (playerMoves) => {
  //  rename function
  const { data, end, status: isValidStart } = await initialStep(playerMoves);
  if (isValidStart) {
    return connectPoints(end, data);
  }
  startGame(); //not necessary to call game again from start
};

const paintAnchors = () => {
  paintPositions(anchors[0].x, anchors[0].y, color.anchor);
  paintPositions(anchors[1].x, anchors[1].y, color.anchor);
};

activateMouse();

export const startGame = () => {
  console.clear();
  displayBoard();
  paintAnchors();
  const playerMoves = [];
  gameBegins(playerMoves);
};
