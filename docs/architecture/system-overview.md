# System overview

## Runtime flow

1. The API authenticates a user and authorises an action against the active organisation.
2. The monitor scheduler finds due, enabled monitors and emits durable check jobs.
3. The dispatcher routes jobs to eligible regional probes or worker pools.
4. Workers execute bounded checks and publish immutable results.
5. The incident engine evaluates results under the monitor's verification policy.
6. The notification engine delivers configured messages and records attempts.
7. The API serves monitor state, history and incidents; the web client receives updates through SSE/WebSocket.

## Service boundaries

Services communicate through versioned contracts rather than sharing private implementation details. Messages include event IDs, tenant and monitor references, creation time, schema version and trace correlation. Consumers must be idempotent.

## Failure handling

- A failed worker must not silently lose a check; durable jobs need bounded retries and dead-letter handling.
- A stale probe is marked unhealthy and excluded from quorum until it recovers.
- A single failed probe should not automatically declare a global outage when a multi-probe policy is configured.
- Notification failure must not roll back an incident transition.
- Database outages must fail closed for writes and surface health degradation.

## Deployment direction

Use managed PostgreSQL, Redis, NATS-compatible durable messaging, object storage and VictoriaMetrics where available. Package services as containers. Terraform is the intended infrastructure-as-code layer. Kubernetes is intentionally deferred until measured scale or operational constraints justify it.
