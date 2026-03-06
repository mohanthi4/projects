import { describe, it } from "jsr:@std/testing/bdd";
import { assertEquals } from "jsr:@std/assert";
import {
  getValidStart,
  isAnchorPoint,
  isValidStart,
  parseValue,
} from "../src/game.js";

describe("point check in valid start point ", () => {
  describe("point check in anchor", () => {
    it("point is same as anchor", () => {
      const anchor = { x: 2, y: 3 };
      const point = { x: 2, y: 3 };
      assertEquals(isAnchorPoint(anchor, point), true);
    });
    it("point is different from anchor", () => {
      const anchor = { x: 2, y: 3 };
      const point = { x: 1, y: 3 };
      assertEquals(isAnchorPoint(anchor, point), false);
    });
  });

  describe("valid start point", () => {
    it("start point is in anchors", () => {
      const point = { x: 1, y: 2 };
      assertEquals(isValidStart(point), true);
    });
    it("start point is not in anchors", () => {
      const point = { x: 1, y: 3 };
      assertEquals(isValidStart(point), false);
    });
  });
});

describe("data from user", () => {
  it("parse the value", () => {
    const value = [0, 0, 0, 0, 53, 43];
    assertEquals(parseValue(value), { x: 21, y: 11 });
  });

});
