# Security model

## Threat boundaries

- Browser clients are untrusted.
- Public target URLs and DNS records are untrusted.
- Agents and probes are separate principals and may be compromised.
- Queue messages may be duplicated, delayed or malformed.
- Tenant identifiers in requests are hints, not proof of access.

## Required controls

1. Strong authentication, session revocation and MFA support.
2. Organisation roles and least-privilege service identities.
3. Tenant isolation in application and database layers.
4. Managed encryption keys for notification credentials and integration secrets.
5. Mutual TLS or signed, short-lived device credentials for agents/probes.
6. Outbound egress policy and connection-time SSRF/DNS-rebinding protection.
7. Input validation, output encoding, CSRF protection where cookie sessions are used, and secure headers.
8. Per-user, per-tenant, per-target and per-IP rate limits.
9. Audit trail for membership, credential, monitor and notification changes.
10. Backup encryption, restoration tests, dependency scanning and image scanning.

## Agent design

Agents initiate outbound authenticated connections. Enrolment credentials are single-use and short-lived. Device credentials are revocable and rotated. The server sends only typed, allow-listed configuration. No arbitrary shell, executable upload, or unrestricted filesystem command channel is permitted.
