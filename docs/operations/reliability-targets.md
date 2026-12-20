# Reliability objectives (initial targets)

These are proposed engineering targets, not current service guarantees.

| Measure                       | Initial target                        | Measurement                       |
| ----------------------------- | ------------------------------------- | --------------------------------- |
| API availability              | 99.9% monthly                         | External synthetic checks         |
| Confirmed incident processing | Under 30 seconds after confirmation   | Event timestamps                  |
| Dashboard state propagation   | Under 5 seconds for connected clients | Server event to client receipt    |
| Notification dispatch         | Under 30 seconds after incident event | Queue enqueue to provider request |

## Operational requirements

- Monitor the monitoring system from an independent external service.
- Publish health/readiness endpoints that do not expose secrets.
- Track scheduler lag, queue age/depth, worker saturation, probe freshness, incident processing delay and notification delivery.
- Alert on missing telemetry as well as explicit failures.
- Define backup retention, restore objectives and tested recovery procedures before production.
- Maintain runbooks for database outage, queue outage, region loss, compromised agent/probe and notification-provider outage.
