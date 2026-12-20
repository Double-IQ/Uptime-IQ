import assert from "node:assert/strict";
import test from "node:test";
import { HealthController } from "./health.controller.js";

test("health endpoint returns service identity and an ISO timestamp", () => {
  const result = new HealthController().getHealth();

  assert.equal(result.status, "ok");
  assert.equal(result.service, "uptimeiq-api");
  assert.equal(Number.isFinite(Date.parse(result.timestamp)), true);
});
