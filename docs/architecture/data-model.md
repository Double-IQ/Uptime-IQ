# Data model

The following is the logical minimum model. Physical schemas and migrations must be added with the corresponding milestone; this document is not a claim that tables already exist.

| Entity                | Purpose                            | Key constraints                           |
| --------------------- | ---------------------------------- | ----------------------------------------- |
| users                 | Human identities                   | Unique normalised email                   |
| organisations         | Tenant boundary                    | Stable opaque ID                          |
| memberships           | User-to-organisation roles         | Unique user + organisation                |
| sessions              | Authenticated sessions             | Hashed refresh/session secrets; revocable |
| monitors              | Monitor definition and ownership   | Organisation-scoped                       |
| monitor_configs       | Versioned monitor configuration    | Validated by monitor type                 |
| monitor_checks        | Immutable execution results        | Time, region, status, latency             |
| incidents             | Active and historical incidents    | Organisation + monitor scoped             |
| incident_events       | Incident timeline                  | Append-only event history                 |
| probes                | Registered regional/private probes | Revocable identity                        |
| probe_health          | Probe heartbeat and health         | Expiring liveness                         |
| server_agents         | Enrolled host agents               | Revocable device identity                 |
| agent_metrics         | Host telemetry                     | Time-series retention policy              |
| notification_channels | User/org destinations              | Encrypted credentials                     |
| notification_history  | Delivery attempts                  | Retry and provider response metadata      |
| subscriptions         | Product plan and usage             | Tenant-scoped                             |
| audit_logs            | Security and administrative audit  | Append-only, tenant-aware                 |

All tenant-owned records must carry an organisation key or be reachable only through a tenant-owned parent with enforced access controls. Database queries must never rely on client-provided tenant IDs as authorisation.
