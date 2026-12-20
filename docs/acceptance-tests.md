# Product acceptance checklist

The product is not complete until the following end-to-end flows pass in a deployed test environment.

## Core customer journey

- [ ] A user can register, authenticate, log out and revoke sessions.
- [ ] A user can create an organisation and invite another member with a restricted role.
- [ ] Tenant A cannot read or mutate Tenant B resources by changing IDs, paths, headers or query parameters.
- [ ] A customer can create, edit, pause, resume and delete an HTTP monitor.
- [ ] A monitor executes on schedule and exposes timestamped history and latency.
- [ ] A controlled test outage is independently verified before an incident opens.
- [ ] Recovery closes the incident according to the configured success policy.
- [ ] Incident timeline records state changes and actor/system attribution.
- [ ] A configured Web Push subscription receives incident and recovery notifications.
- [ ] A customer can install the dashboard as a PWA on a supported mobile device.

## Infrastructure coverage

- [ ] DNS and TCP monitors work from supported regions.
- [ ] Linux and Windows agents enrol, report health and can be revoked.
- [ ] Host metrics and service checks are visible with correct timestamps.
- [ ] Authorised private probes can monitor private targets without exposing them publicly.
- [ ] Database, network, API and heartbeat monitor types have documented permissions and tests.

## Security and reliability

- [ ] SSRF, redirect-to-private, DNS rebinding, IPv6 local, link-local and metadata endpoint tests pass.
- [ ] Tenant isolation tests run against the real persistence layer.
- [ ] Duplicate, delayed and reordered queue events do not duplicate or corrupt incidents.
- [ ] Worker/probe loss is detected and does not create false target outages.
- [ ] Notification retries are bounded, idempotent and auditable.
- [ ] Backup restore, rate limits, secret redaction and dependency/container scanning are verified.
- [ ] UptimeIQ monitors its own API, dashboard, workers and probe fleet from outside its hosting environment.

## Commercial readiness

- [ ] Public status pages, maintenance windows and access controls work.
- [ ] Usage metering and plan quotas are enforced server-side.
- [ ] Load, security and recovery tests pass at an agreed capacity.
- [ ] Operational runbooks and support procedures are complete.
