# ADR 0001: Architecture baseline

- **Status:** Accepted as initial direction
- **Date:** 2026-12-20

## Context

UptimeIQ must support both small private deployments/use and commercial multi-customer operation, broad infrastructure coverage, agentless checks and installable agents, and a cloud-hosted PWA-first experience.

## Decision

Use a TypeScript monorepo for web/API/product services and Go for long-running monitoring agents/probes. Start with managed PostgreSQL, Redis, NATS JetStream, VictoriaMetrics and object storage. Package workloads with Docker and provision infrastructure with Terraform. Defer Kubernetes until evidence justifies it.

## Consequences

- Shared contracts and validation must be versioned and tested.
- Service boundaries must not assume exactly-once queue delivery.
- Infrastructure choices remain subject to cost, region and provider evaluation before provisioning.
- This ADR records the design direction; it does not assert that infrastructure exists.
