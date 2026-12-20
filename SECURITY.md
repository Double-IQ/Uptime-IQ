# Security Policy

## Reporting

Do not disclose vulnerabilities in public issues. Report suspected security issues privately to the repository maintainers through GitHub's private vulnerability reporting feature, if enabled.

## Security boundaries

- Tenant identity must be derived from authenticated server-side context, never trusted from a client-supplied organisation ID alone.
- Enforce tenant isolation in application queries and database policy where supported.
- Store credentials and tokens only in a managed secret store in deployed environments; never commit them.
- Public probes must block loopback, private, link-local, multicast, reserved and cloud metadata destinations. Resolve and validate DNS on every connection and redirect; defend against DNS rebinding.
- Agent and probe traffic must use authenticated, encrypted channels with revocable identities.
- Agents must not expose arbitrary shell execution or unrestricted file access.
- Apply least privilege to database users, service identities and integrations.
- Rate-limit authentication, monitor creation, outbound checks and notification endpoints.
- Record security-relevant administrative actions in an append-only audit trail.

## Scope

This policy describes requirements. It does not imply that controls have been implemented or independently audited. Reported issues must be assessed against the actual deployed version.
