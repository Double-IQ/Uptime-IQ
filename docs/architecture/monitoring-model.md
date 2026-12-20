# Monitoring model

## Monitor types

| Type              | Execution location                                 | Initial checks                                          |
| ----------------- | -------------------------------------------------- | ------------------------------------------------------- |
| HTTP/HTTPS        | Public regional probes or authorised private probe | Reachability, status, TLS, latency, assertions          |
| DNS               | Regional probes                                    | Resolution, expected records, propagation               |
| TCP               | Regional probes or private probe                   | Connection and latency                                  |
| Server            | Installed host agent                               | CPU, memory, disk, uptime, configured services          |
| Database          | Private/authorised worker                          | Authenticated lightweight health query                  |
| Network           | Regional/private network probe                     | Supported protocol and device health                    |
| Heartbeat         | API ingestion                                      | Expected periodic signal and missed-heartbeat detection |
| Cloud/application | Supported integration workers                      | Provider/API-specific health signals                    |

## Result contract

A check result must include schema version, check ID, monitor ID, organisation ID, probe/agent ID, region, start/end timestamps, outcome, measured latency where applicable, and a bounded diagnostic code. Sensitive response bodies and credentials must not be stored by default.

## Outage verification

Verification policy is configurable by monitor type and plan. For externally monitored targets, use independent probe locations and a quorum/confirmation window. Do not count repeated attempts from the same unhealthy probe as independent evidence. Mark probe health separately from target health. Recovery should also require a configurable success policy to reduce flapping.

## Scheduling and safety

Use per-monitor timeouts, concurrency caps, retry budgets and jitter. Enforce destination allow/deny rules at connection time, not only when a monitor is saved. Validate every redirect and DNS answer. Never fetch arbitrary user-provided URLs from the API process itself.
