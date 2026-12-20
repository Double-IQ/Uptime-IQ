# UptimeIQ Production Progress Checklist

**How to use:** Tick an item only when it is complete and its evidence is linked in the related pull request, issue or release record. Keep blockers explicit. A gate is complete only when its exit criteria have been demonstrated.

Status convention for issue/PR tracking: **Not started · In progress · Blocked · In review · Done · Deferred**

## Gate 1 — Engineering foundation

- [x] UIQ-001 Review foundation branch and confirm scope of PR #1.
- [x] UIQ-002 Validate GitHub Actions on the proposed foundation baseline.
- [x] UIQ-003 Commit pnpm lockfile and use frozen dependency installation.
- [ ] UIQ-004 CI runs build, typecheck, unit tests, lint and formatting.
- [ ] UIQ-005 Add dependency vulnerability and secret scanning.
- [ ] UIQ-006 Establish database migration tooling and migration checks.
- [ ] UIQ-007 Define environment separation and secrets-management approach.
- [ ] UIQ-008 Create repeatable staging deployment and rollback procedure.
- [ ] UIQ-009 Protect main with required checks and review.

**Gate exit:** A clean environment builds and tests repeatably; staging deploy and rollback are demonstrated.

## Gate 2 — Identity and customer accounts

- [ ] UIQ-010 Implement registration, login, logout and refresh/session lifecycle.
- [ ] UIQ-011 Implement session revocation and secure password storage.
- [ ] UIQ-012 Implement organisations and membership management.
- [ ] UIQ-013 Implement role-based permissions.
- [ ] UIQ-014 Implement tenant-scoped authorisation for every tenant resource.
- [ ] UIQ-015 Add audit events for security-sensitive changes.
- [ ] UIQ-016 Test cross-tenant access through manipulated IDs, paths, headers and query parameters.

**Gate exit:** Two organisations cannot access each other's data, including through manipulated request parameters.

## Gate 3 — Working monitoring engine

- [ ] UIQ-017 Define and migrate monitor schema.
- [ ] UIQ-018 Implement HTTP/HTTPS monitor create, read, update, pause, resume and delete.
- [ ] UIQ-019 Validate monitor configuration and target URLs.
- [ ] UIQ-020 Implement durable scheduler with persisted next-run state.
- [ ] UIQ-021 Implement durable dispatch and idempotent job handling.
- [ ] UIQ-022 Add unique check IDs, bounded retries, timeouts, jitter and concurrency limits.
- [ ] UIQ-023 Implement probe registration, identity and health heartbeat.
- [ ] UIQ-024 Implement HTTP/HTTPS check execution from independent probes.
- [ ] UIQ-025 Persist immutable check results with timestamps, outcome, region and latency.
- [ ] UIQ-026 Expose monitor history and latest status through the API.
- [ ] UIQ-027 Implement connection-time SSRF and DNS-rebinding protection.
- [ ] UIQ-028 Test private/loopback/link-local/IPv6/metadata and redirect protections.
- [ ] UIQ-029 Test scheduler restart, queue outage, duplicate delivery and worker loss.

**Gate exit:** A customer adds a real website and sees automatically collected, timestamped results.

## Gate 4 — Incidents and notifications

- [ ] UIQ-030 Define suspected, confirmed, regional and global outage states.
- [ ] UIQ-031 Implement configurable independent-probe quorum and confirmation window.
- [ ] UIQ-032 Ensure repeated checks from one probe do not count as independent votes.
- [ ] UIQ-033 Track probe health separately from target health.
- [ ] UIQ-034 Implement incident open, acknowledge, resolve and append-only timeline.
- [ ] UIQ-035 Implement recovery threshold and flapping suppression.
- [ ] UIQ-036 Make incident transitions idempotent under duplicate/reordered events.
- [ ] UIQ-037 Implement notification channel configuration and secret protection.
- [ ] UIQ-038 Implement email notification delivery, retries and delivery history.
- [ ] UIQ-039 Implement Web Push subscription lifecycle and delivery.
- [ ] UIQ-040 Implement maintenance windows and notification preferences.
- [ ] UIQ-041 Test controlled outage, confirmation, notification and recovery end-to-end.

**Gate exit:** A controlled outage creates an accurate incident; recovery closes it; notifications are delivered without duplicate transitions.

## Gate 5 — Customer-facing product

- [ ] UIQ-042 Build responsive customer dashboard.
- [ ] UIQ-043 Display monitor status, uptime and latency history.
- [ ] UIQ-044 Display incident timeline and probe confidence.
- [ ] UIQ-045 Implement monitor create/edit/pause/resume flows in UI.
- [ ] UIQ-046 Implement organisation and member settings.
- [ ] UIQ-047 Implement notification settings and test-notification flow.
- [ ] UIQ-048 Implement PWA installability and service worker.
- [ ] UIQ-049 Test loading, empty, error and degraded states.
- [ ] UIQ-050 Complete accessibility and supported-device checks.

**Gate exit:** A customer operates the service independently without administrative intervention.

## Gate 6 — Production hardening and launch

- [ ] UIQ-051 Publish OpenAPI specification and contract tests.
- [ ] UIQ-052 Add structured logs, request IDs and distributed tracing.
- [ ] UIQ-053 Separate liveness and dependency-aware readiness checks.
- [ ] UIQ-054 Track scheduler lag, queue age/depth, worker saturation and probe freshness.
- [ ] UIQ-055 Track incident-processing delay and notification delivery failures.
- [ ] UIQ-056 Set up independent external monitoring of UptimeIQ.
- [ ] UIQ-057 Configure encrypted backups and retention.
- [ ] UIQ-058 Perform and document a successful database restore.
- [ ] UIQ-059 Run load and soak tests at agreed launch capacity.
- [ ] UIQ-060 Run security testing including tenant isolation and SSRF scenarios.
- [ ] UIQ-061 Create runbooks for database, queue, region, probe and notification failures.
- [ ] UIQ-062 Test deployment rollback and service recovery.
- [ ] UIQ-063 Agree and validate availability, latency, RTO and RPO targets.
- [ ] UIQ-064 Complete production launch review and sign-off.

**Gate exit:** Reliability, security, capacity, recovery and operational readiness targets are demonstrated.

## Post-launch V1.1 — Monitoring expansion

- [ ] UIQ-065 Add DNS monitoring.
- [ ] UIQ-066 Add TCP monitoring.
- [ ] UIQ-067 Add TLS certificate expiry monitoring.
- [ ] UIQ-068 Add domain expiry monitoring.
- [ ] UIQ-069 Add early latency degradation alerts.
- [ ] UIQ-070 Add smart incident grouping and root-cause hints.

## Post-launch V1.2 — Agents

- [ ] UIQ-071 Define secure agent enrolment and revocation.
- [ ] UIQ-072 Implement Linux server agent.
- [ ] UIQ-073 Implement Windows server agent.
- [ ] UIQ-074 Implement host CPU, memory, disk and uptime telemetry.
- [ ] UIQ-075 Implement configured service/process health checks.
- [ ] UIQ-076 Verify agent commands are typed and allow-listed; prohibit arbitrary shell execution.

## Post-launch V1.3 / V2 — Expansion

- [ ] UIQ-077 Add selected database monitoring integrations.
- [ ] UIQ-078 Add selected network-device monitoring integrations.
- [ ] UIQ-079 Add monitor dependency mapping.
- [ ] UIQ-080 Add public status pages and maintenance communications.
- [ ] UIQ-081 Add server-side usage metering and plan quotas.
- [ ] UIQ-082 Evaluate billing integration.
- [ ] UIQ-083 Evaluate Kubernetes only if measured operational need justifies it.

---

## Progress evidence log

| Date       | Task ID / Gate   | Status               | Evidence (PR, issue, test, deployment)                                                                                                                                                                   | Blocker / Notes                                                                           |
| ---------- | ---------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 2026-12-20 | UIQ-001 / Gate 1 | Done                 | PR #1 reviewed and merged: https://github.com/Double-IQ/Uptime-IQ/pull/1                                                                                                                                 | Existing foundation retained; two newer production-plan documents on main were preserved. |
| 2026-12-20 | UIQ-002 / Gate 1 | Done                 | GitHub Actions run 50661799291                                                                                                                                                                           | Typecheck, tests and repository-integrity jobs passed on PR head.                         |
| 2026-12-20 | UIQ-003 / Gate 1 | Done (PR validation) | PR #2: https://github.com/Double-IQ/Uptime-IQ/pull/2; bootstrap run 50664086436 passed; clean frozen-install run 50664088256 passed, including tracked/non-empty lockfile and unchanged-lockfile checks. | Verified on the PR merge checkout; confirm again on main after PR integration.            |
