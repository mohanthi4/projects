export const message = {
  loss: "opps, 😱 not connected all dots",
  win: " wins 🏆",
  invalid: "❗️not a vaild move",
};

const anchorPoints = [
  [{ x: 1, y: 1 }, { x: 3, y: 1 }],
  [{ x: 5, y: 1 }, { x: 1, y: 2 }],
  [{ x: 5, y: 1 }, { x: 3, y: 1 }],
];

export const anchors = [
  { x: 5, y: 1 }, { x: 1, y: 2 }
];

export const generatePoints = () => GRID.filter((e) => e.x % 2);

export const generateGrid = () => {
  const grid = [];
  const width = BOARD_WIDTH + (BOARD_WIDTH - 1);
  for (let yPoint = 1; yPoint <= BOARD_HEIGHT; yPoint++) {
    for (let xPoint = 1; xPoint <= width; xPoint++) {
      grid.push({ x: xPoint, y: yPoint });
    }
  }
  return grid;
};

export const TOTAL_POINTS = 16;
const BOARD_HEIGHT = 4;
export const BOARD_WIDTH = 4;
export const color = {
  point: "42",
  anchor: "43",
};
export const GRID = generateGrid();
export const POINTS = generatePoints();
export const pointer = "* ";