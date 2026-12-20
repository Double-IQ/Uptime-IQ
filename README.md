# UptimeIQ

**Always watching. Always connected.**

UptimeIQ is a cloud-hosted, multi-tenant monitoring platform for websites, APIs, servers, databases, network infrastructure, cloud services and application workloads. It supports agentless checks and installable agents, with a Progressive Web App (PWA) dashboard and mobile push notifications as the initial user-facing channel.

> **Project status:** foundation / pre-alpha. This repository currently contains the project specification and implementation plan. A capability is not considered implemented merely because it appears in the specification.

## Product principles

- Monitor infrastructure, not only websites.
- Support both agentless checks and authenticated, installable agents.
- Verify outages using independent probes where appropriate to reduce false positives.
- Keep tenant data isolated and secrets protected.
- Prefer durable, observable background processing over fragile in-request work.
- Start with managed cloud services and containers; do not introduce Kubernetes before operational need is demonstrated.
- Never execute arbitrary remote shell commands through an agent.

## Architecture

The intended system is a TypeScript web/API platform with Go-based monitoring components:

| Component                       | Intended responsibility                         |
| ------------------------------- | ----------------------------------------------- |
| `apps/web`                      | Customer dashboard and installable PWA          |
| `apps/admin`                    | Internal operational administration             |
| `apps/status-page`              | Public status pages                             |
| `apps/api`                      | Versioned REST API and realtime updates         |
| `services/scheduler`            | Due-monitor scheduling                          |
| `services/dispatcher`           | Durable check dispatch                          |
| `services/workers`              | Agentless check execution                       |
| `services/incident-engine`      | Multi-result verification, incident lifecycle   |
| `services/notification-engine`  | Notification delivery and retry handling        |
| `services/analytics`            | Aggregation and reporting                       |
| `agents/server-agent`           | Authenticated host metrics and health reporting |
| `agents/regional-probe`         | Independent regional availability probes        |
| `agents/network-probe`          | Network and protocol checks                     |
| `packages/monitoring-contracts` | Shared check/result/event contracts             |
| `packages/shared-types`         | Shared domain types                             |
| `packages/validation`           | Shared input validation                         |
| `packages/api-client`           | Typed API client                                |
| `packages/ui`                   | Shared interface components                     |
| `infrastructure`                | Docker, Terraform and operational configuration |

### Technology direction

- Web/PWA: Next.js, React and TypeScript.
- API: NestJS / TypeScript, REST under `/api/v1`, with SSE or WebSocket for live updates.
- Monitoring agents and regional probes: Go.
- Primary relational store: PostgreSQL.
- Time-series metrics: VictoriaMetrics.
- Cache, short-lived coordination and rate limiting: Redis.
- Durable job/event distribution: NATS JetStream.
- Object storage: S3-compatible storage.
- Packaging and delivery: Docker and GitHub Actions; Terraform for reproducible infrastructure.

These are architectural choices, not claims that the services have been provisioned or deployed.

## Monitoring scope

1. HTTP/HTTPS websites and endpoints, including status, latency, TLS and response assertions.
2. DNS and domain expiry.
3. TCP and supported network protocol checks.
4. Linux and Windows host health through an installable agent.
5. Databases and message brokers through explicitly configured, least-privilege checks.
6. Network devices and infrastructure services.
7. APIs, applications, background jobs and heartbeat monitors.
8. Cloud service and workload health through supported integrations.

Private/internal targets require an explicitly authorised agent or private probe. Public agentless checks must defend against SSRF, DNS rebinding, redirects into private address space, loopback/link-local destinations and cloud metadata endpoints.

## Reliability and security requirements

- Multi-probe confirmation for suitable externally monitored targets.
- Durable scheduling and event processing, retries and idempotent incident transitions.
- Independent monitoring of UptimeIQ itself.
- HTTPS everywhere; secrets encrypted using managed key management.
- Argon2id password hashing, MFA support and short-lived sessions/tokens.
- Organisation membership and role-based access control, with database-enforced tenant isolation.
- Mutual TLS or equivalent strong identity for probe/agent communications.
- Strict outbound destination validation and egress controls.
- Rate limits, audit events, backups, dependency scanning and container scanning.
- Agents expose a narrow authenticated telemetry/check-in protocol; no arbitrary remote shell.

## Repository layout

The target monorepo layout is documented in [docs/architecture/repository-layout.md](docs/architecture/repository-layout.md). The implementation status is tracked in [docs/IMPLEMENTATION-STATUS.md](docs/IMPLEMENTATION-STATUS.md), and the delivery sequence in [docs/roadmap.md](docs/roadmap.md).

## Development

The repository is being established in milestones. See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch, review and quality expectations. Do not deploy infrastructure or connect production customer systems until the relevant environment, credentials, cost controls and authorisation have been explicitly configured.

## License

License selection is pending. All rights reserved by default until a license is added.
