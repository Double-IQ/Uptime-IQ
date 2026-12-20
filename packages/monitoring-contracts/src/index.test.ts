import assert from "node:assert/strict";
import test from "node:test";
import { isIsoDateTime, isValidTimeout } from "./index.js";

test("accepts ISO date-time values", () => {
  assert.equal(isIsoDateTime("2026-12-20T12:00:00.000Z"), true);
});

test("rejects non date-time values", () => {
  assert.equal(isIsoDateTime("not-a-date"), false);
  assert.equal(isIsoDateTime("2026-12-20"), false);
});

test("accepts bounded integer timeouts", () => {
  assert.equal(isValidTimeout(100), true);
  assert.equal(isValidTimeout(30_000), true);
  assert.equal(isValidTimeout(120_000), true);
});

test("rejects invalid timeouts", () => {
  assert.equal(isValidTimeout(99), false);
  assert.equal(isValidTimeout(120_001), false);
  assert.equal(isValidTimeout(1.5), false);
});
