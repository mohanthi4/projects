// drawBoard, drawPoints, showError, gameOver are ui

import { color } from "../data/input.js";
import {
  activateMouse,
  createBoardElements,
  createGridBoard,
  deactivateMouse,
  disableSetRaw,
  drawAnchors,
  drawBoard,
  drawPoint,
  enableSetRaw,
  gameOver,
  getEndPoint,
  getValidStart,
  isEndPoint,
  playGame,
  showError,
  sleep,
} from "./game.js";

const drawBoardWithAnchors = async (board) => {
  console.clear();
  drawBoard(board);
  drawAnchors();
  await sleep(1000);
};

const createBoard = () => {
  const board = createBoardElements();
  return createGridBoard(board);
};

export const startGame = async () => {
  enableSetRaw();
  activateMouse();
  const board = createBoard();
  await drawBoardWithAnchors(board);
  const playerMoves = [];
  const startPoint = await getValidStart();
  playerMoves.push(startPoint);
  const endPoint = getEndPoint(startPoint);
  drawPoint(startPoint, color.point);

  while (true) {
    const { status, point } = await playGame(playerMoves, endPoint);
    if (status === true) {
      drawPoint(point, color.point);
      playerMoves.push(point);
      if (isEndPoint(endPoint, point.x, point.y)) {
        break;
      }
    }
  }

  gameOver(playerMoves);
  deactivateMouse();
  disableSetRaw();
};
