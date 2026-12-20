# UptimeIQ Production Improvement Plan

**Purpose:** Turn the existing foundation into a dependable, production-ready monitoring product through a focused, measurable delivery sequence.

**Assessment baseline:** Foundation / pre-alpha. The architecture and product direction are established, but most customer-facing and monitoring capabilities remain to be implemented.

## 1. Executive recommendation

Keep the existing architectural direction, reduce the first release to a complete HTTP/HTTPS monitoring product, and prioritise the monitoring execution engine over a broad feature set or a polished dashboard.

The fastest credible route to production is a focused product that:

- Executes real scheduled checks.
- Stores trustworthy, timestamped results.
- Verifies outages and recovery using independent probes.
- Reliably notifies customers.
- Protects tenant data and the monitoring infrastructure itself.

Do not attempt to deliver every monitor type, agent, integration, status-page feature and commercial control before the first release. Design for expansion, but implement only what V1 needs.

## 2. Architecture to retain

- **TypeScript / NestJS:** API and product services.
- **Go:** long-running probes and agents.
- **PostgreSQL:** authoritative relational data and monitor schedules.
- **NATS JetStream:** durable job dispatch and event delivery.
- **Redis:** caching, coordination and rate limiting.
- **VictoriaMetrics:** time-series metrics.
- **Docker and Terraform:** deployment direction.
- **Kubernetes:** defer until scale or operational evidence justifies the added complexity.

Preserve multi-probe outage verification, explicit tenant isolation, SSRF protection, idempotent processing and independent self-monitoring as core design requirements.

## 3. Recommended V1 scope

Deliver a complete, dependable HTTP/HTTPS monitoring service before expanding into other monitor types.

V1 should include:

- Registration, authentication, organisations, memberships and roles.
- Tenant-scoped authorisation and security audit events.
- HTTP/HTTPS monitor create, edit, pause, resume and delete.
- Durable scheduling and dispatch with idempotent check processing.
- Independent probe execution and probe-health tracking.
- Immutable check history, latency and current status.
- Outage confirmation, recovery confirmation and incident timelines.
- Email and Web Push notifications with delivery history.
- Responsive customer dashboard and installable PWA.
- Production observability, backups, restore testing, runbooks and rollback.

## 4. Delivery gates and exit criteria

### Gate 1 — Engineering foundation

- Integrate and validate the existing foundation through the normal review process.
- Commit a reproducible pnpm lockfile and use frozen dependency installation.
- Establish database migrations, environment configuration and secrets handling.
- Add CI build, typecheck, tests, lint, formatting, dependency and secret checks.
- Create a repeatable staging environment and deployment/rollback approach.

**Exit:** A clean environment can be built and tested repeatedly; staging can be deployed and rolled back.

### Gate 2 — Identity and customer accounts

- Registration, login, logout, refresh and session revocation.
- Organisations, memberships, invitations and role-based permissions.
- Enforced tenant isolation in application and persistence layers.
- Audit events for security-sensitive and administrative changes.
- Tests proving one tenant cannot access another tenant's records.

**Exit:** Two separate organisations cannot access each other's data, including by manipulating IDs, paths, headers or query parameters.

### Gate 3 — Working monitoring engine

- Create, edit, pause, resume and delete HTTP/HTTPS monitors.
- Durable scheduler and dispatch; unique check IDs and idempotent processing.
- Bounded timeouts, retries, jitter and concurrency controls.
- Independent probe execution and health tracking.
- Immutable check history with timestamps, outcome, region and latency.
- Connection-time SSRF and DNS-rebinding protections.

**Exit:** A customer can add a real website and see automatically collected, timestamped monitoring results.

### Gate 4 — Incidents and notifications

- Configurable outage confirmation/quorum policy across independent probes.
- Distinguish suspected, confirmed, regional and global outage states where applicable.
- Incident open, acknowledge, resolve and append-only timeline.
- Recovery confirmation and flapping suppression.
- Email/Web Push delivery, bounded retries and delivery history.
- Maintenance windows and notification preferences.

**Exit:** A controlled outage creates an accurate incident; recovery closes it; notifications are delivered without duplicate incident transitions.

### Gate 5 — Customer-facing product

- Responsive dashboard and installable PWA.
- Monitor status, uptime, latency trends and historical check results.
- Incident timeline, filters and clear probe-confidence indicators.
- Customer settings, organisation members and notification management.
- Accessible loading, empty, error and degraded-service states.

**Exit:** A customer can operate the service independently without administrative intervention.

### Gate 6 — Production hardening and launch

- Load, soak, security and failure-injection tests.
- Encrypted backups and a demonstrated restore procedure.
- External monitoring of API, dashboard, scheduler, queues and probes.
- Operational alerts for queue age, scheduler lag, probe freshness and notification failures.
- Runbooks for database, queue, region, probe and notification-provider failures.
- Deployment automation, rollback, capacity limits and incident response ownership.

**Exit:** The deployed service meets agreed reliability, security, capacity and recovery targets.

## 5. Technical improvements and design decisions

### Durable scheduling and execution

Keep monitor schedules and authoritative state in PostgreSQL. Use NATS JetStream for durable dispatch/events. Every check needs a unique ID, bounded retry policy, timeout, jitter and trace correlation. Record missed or delayed checks; never silently lose scheduled work. Make consumers idempotent.

### Independent outage verification

Begin with three independent probe locations where practical. Use configurable quorum and a short confirmation window. Repeated attempts from one probe must not count as independent evidence. Track probe health separately from target health and use a separate recovery threshold.

### SSRF and outbound safety

Validate destinations at connection time, not only when a monitor is saved. Defend against loopback, private, link-local, IPv6 local, metadata endpoints, mixed DNS answers, DNS rebinding and redirects to prohibited destinations. Revalidate every redirect and resolved address. Keep sensitive headers and credentials out of queue payloads and logs.

### Versioned runtime contracts

Use runtime schema validation in addition to TypeScript types. Add immutable result IDs, correlation IDs, attempt metadata and explicit error classification. Align incident signals with the result contract and define compatibility rules before services evolve independently.

### API production readiness

Publish OpenAPI; standardise validation and error envelopes; use cursor pagination, request IDs, rate limits, structured logs and tracing. Separate liveness from readiness. Readiness should reflect the dependencies required by that service. Drain work gracefully during shutdown.

### Agent security

Use short-lived, single-use enrolment credentials and revocable device identity. Use mutual TLS or an equivalent strong protocol, rotate credentials, send only typed allow-listed instructions and prohibit arbitrary shell execution.

### Operational observability

Measure scheduler lag, queue age/depth, worker saturation, probe freshness, check completion rate, incident-processing delay and notification delivery. Alert on missing telemetry as well as explicit failures. Monitor UptimeIQ from outside its own hosting environment.

## 6. Engineering workflow and release controls

- Protect main: require passing checks, review and controlled merge permissions.
- Use a committed lockfile and frozen installs for reproducible CI.
- CI should include install, build, typecheck, tests, lint, formatting, migration checks, dependency scanning and secret scanning.
- Add integration tests against real PostgreSQL and the chosen durable queue, not only mocked unit tests.
- Add API contract tests and end-to-end tests for the complete customer journey.
- Use separate staging and production environments, with explicit approvals and rollback.
- Do not treat green CI as production proof when tests do not exercise real workflows and failure modes.
- Link acceptance evidence to each milestone's pull request and update the implementation checklist.

## 7. Initial reliability targets to agree

The following are proposed starting targets, not current service guarantees. Confirm them against infrastructure cost and product expectations before launch:

- API availability: 99.9% monthly.
- Incident processing: under 30 seconds after outage confirmation.
- Dashboard status propagation: under 5 seconds after a confirmed state change.
- Notification dispatch: under 30 seconds after the incident transition.
- Documented and tested recovery time objective (RTO) and recovery point objective (RPO).

## 8. Deliberately defer

- Kubernetes before measured need.
- A large internal administration application before the customer workflow is proven.
- Advanced analytics or AI diagnosis before reliable underlying data exists.
- Every database and network integration in the first release.
- Multiple agent platforms before the regional probe execution model is dependable.
- Complex billing automation before product usage and plan limits are understood.

## 9. Production launch definition

UptimeIQ should not be called production-ready until:

1. A customer can register, create an organisation and add a real HTTP/HTTPS monitor.
2. Checks execute automatically from independent probes and are stored with trustworthy timestamps and measurements.
3. The product distinguishes target failure from probe failure and confirms recovery.
4. Incidents and notifications work end-to-end and are auditable.
5. Tenant-isolation and outbound-request security tests pass.
6. The deployed system has backups, a tested restore, monitoring, alerting, runbooks and rollback.
7. Agreed capacity, availability and recovery objectives are demonstrated in staging or controlled production validation.

## 10. Immediate next actions

1. Review and validate the existing foundation branch and proposed integration.
2. Make the build and CI workflow reproducible.
3. Confirm the initial data model, migrations and service contracts.
4. Implement identity and tenant isolation.
5. Build the durable HTTP/HTTPS monitoring path end-to-end before expanding the UI.
6. Use the companion checklist to record status and acceptance evidence for every task.

## 11. How to use the companion checklist

Use `UptimeIQ-Production-Progress-Checklist.md` as the repository-level progress record. Check an item only when its acceptance evidence exists. Link test output, pull requests, deployment evidence or acceptance results in the relevant issue/PR. A delivery gate is complete only when its exit condition has been demonstrated.

Recommended statuses for a richer tracker are: Not started, In progress, Blocked, In review, Done and Deferred. Use Blocked only when a genuine dependency or decision prevents progress, and record what is needed to unblock it.
