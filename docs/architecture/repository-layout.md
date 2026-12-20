# Repository layout

Target layout:

```text
apps/
  web/                 Customer dashboard and PWA
  admin/               Internal operations console
  status-page/         Public status pages
  api/                 REST API and realtime transport
services/
  scheduler/           Due monitor scheduler
  dispatcher/          Durable job routing
  workers/             Agentless execution workers
  incident-engine/     Verification and incident lifecycle
  notification-engine/ Delivery and retry processing
  analytics/           Aggregations and reporting
agents/
  server-agent/        Host telemetry and health check-in (Go)
  regional-probe/      Independent regional probe (Go)
  network-probe/       Network protocol checks (Go)
packages/
  api-client/          Typed API client
  monitoring-contracts/ Versioned jobs, results and events
  shared-types/        Shared domain types
  validation/          Boundary validation schemas
  ui/                  Shared UI primitives
database/
  migrations/
  seeds/
infrastructure/
  docker/
  terraform/
  monitoring/
docs/
  architecture/
  runbooks/
  adr/
tests/
  integration/
  e2e/
  load/
  security/
```

Workspaces are added as they become real implementations. Avoid creating empty placeholder directories solely to imply completion.
