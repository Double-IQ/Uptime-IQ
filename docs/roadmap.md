# Delivery roadmap

## M0 — Repository and engineering foundation

- Establish monorepo, conventions, architecture and security boundaries.
- Add CI checks, formatting, type checking and test harness.
- Define shared monitoring contracts and database migration conventions.

## M1 — Identity, organisations and API foundation

- Registration/login, sessions, MFA-ready identity model.
- Organisations, memberships, roles and tenant isolation.
- Versioned API, audit events, secret-management interface.

## M2 — Agentless monitoring vertical slice

- Create, edit, pause and delete HTTP monitors.
- DNS and TCP checks with safe outbound resolution.
- Scheduler, durable dispatch, worker execution and check history.
- Latency/status assertions and monitor configuration validation.

## M3 — Incidents and verification

- Independent regional probe results.
- Configurable quorum/verification policy and flapping suppression.
- Incident open, acknowledge, resolve, timeline and audit events.
- Durable retries and idempotent state transitions.

## M4 — Web dashboard, PWA and notifications

- Responsive customer dashboard and live status.
- PWA installability and service worker.
- Web Push subscription lifecycle, delivery retries and notification history.

## M5 — Server agents

- Linux and Windows agent packaging.
- Device enrolment, revocation, secure check-in and host telemetry.
- CPU, memory, disk, uptime and service/process health with explicit permissions.

## M6 — Network, database and application checks

- Network device/protocol probes.
- Least-privilege database health checks.
- Heartbeat/background-job monitors and supported application integrations.

## M7 — Commercial and operational readiness

- Public status pages, maintenance windows and incident communications.
- Plans, usage metering, quotas and billing integration.
- Multi-region capacity, backup/restore drills, load/security tests and operational runbooks.

Each milestone requires acceptance tests, documentation and an explicit status update. No production deployment is implied by completing repository work.
