import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const P = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("a percentage of an amount, and a change from one value to another", () => {
  close(P.percentOf(250, 12), 30);
  const up = P.percentChange(200, 250);
  close(up.change, 50);
  close(up.percent, 25);
  assert.equal(up.direction, "increase");
  const down = P.percentChange(200, 150);
  close(down.percent, -25);
  assert.equal(down.direction, "decrease");
  assert.equal(P.percentChange(80, 80).direction, "no change");
  assert.throws(() => P.percentChange(0, 5), /صفر/);
});

test("raising and lowering by a percentage", () => {
  close(P.increase(80, 15), 92);
  close(P.decrease(80, 15), 68);
  close(P.increase(200, 0), 200);
});

test("simple interest", () => {
  close(P.simpleInterest(1000, 5, 3), 150);
  close(P.simpleInterest(2500, 12, 2), 600);
});

test("compound interest, once a year and monthly", () => {
  close(P.compound(1000, 10, 2), 1210);
  close(P.compound(1000, 10, 2, 12), 1220.39, 1e-4);
  close(P.compound(1000, 10, 0), 1000);
  assert.throws(() => P.compound(1000, 10, 2, 1.5), /رقم صحيح/);
});

test("depreciation", () => {
  close(P.depreciation(1000, 10, 2), 810);
  close(P.depreciation(1000, 0, 5), 1000);
  close(P.depreciation(20000, 25, 1), 15000);
});

test("VAT both ways", () => {
  const added = P.vatOn(100, 14);
  close(added.vat, 14);
  close(added.gross, 114);
  const back = P.vatFromGross(114, 14);
  close(back.net, 100, 1e-9);
  close(back.vat, 14, 1e-9);
});

test("profit and loss as a percentage of the cost", () => {
  const win = P.profitLoss(250, 300);
  close(win.profit, 50);
  close(win.percent, 20);
  assert.equal(win.kind, "profit");
  const lose = P.profitLoss(250, 200);
  close(lose.percent, -20);
  assert.equal(lose.kind, "loss");
});

test("splitting an amount in a ratio adds up exactly", () => {
  const shares = P.splitByRatio(100, [1, 2, 3]);
  assert.deepEqual(shares.shares, [16.67, 33.33, 50]);
  close(shares.totalShared, 100);
  const third = P.splitByRatio(100, [1, 1, 1]);
  assert.deepEqual(third.shares, [33.34, 33.33, 33.33]);
  close(third.totalShared, 100);
  assert.throws(() => P.splitByRatio(100, []), /نسب القسمة/);
  assert.throws(() => P.splitByRatio(100, [1, 0]), /النسبة 2/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.PercentageAndFinance, "object");
  assert.ok(Math.abs(context.PercentageAndFinance.compound(1000, 10, 2) - 1210) < 1e-6);
});