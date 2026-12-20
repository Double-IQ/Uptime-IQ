# API contract outline

Base path: `/api/v1`. All endpoints require TLS. Authenticated endpoints derive the actor and active organisation from verified server-side session/token context.

## Identity

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/refresh`
- `POST /auth/mfa/challenge`
- `POST /auth/mfa/verify`

## Monitors

- `GET /monitors`
- `POST /monitors`
- `GET /monitors/{monitorId}`
- `PATCH /monitors/{monitorId}`
- `DELETE /monitors/{monitorId}`
- `POST /monitors/{monitorId}/pause`
- `POST /monitors/{monitorId}/resume`
- `GET /monitors/{monitorId}/checks`

## Incidents

- `GET /incidents`
- `GET /incidents/{incidentId}`
- `POST /incidents/{incidentId}/acknowledge`
- `POST /incidents/{incidentId}/resolve`

## Agents and probes

- `POST /agents/enrol`
- `POST /agents/{agentId}/heartbeat`
- `POST /agents/{agentId}/metrics`
- `POST /probes/register`
- `POST /probes/{probeId}/heartbeat`

## Notifications and status

- `GET /notification-channels`
- `POST /notification-channels`
- `POST /notification-channels/{channelId}/test`
- `GET /public/status/{slug}`

## API conventions

- Use opaque IDs, cursor pagination and consistent error envelopes.
- Validate request bodies, query parameters and path IDs.
- Apply organisation-scoped authorisation to every tenant resource.
- Use idempotency keys for externally retried mutations and enrolment operations.
- Never return secrets after initial creation; return masked metadata.
- Publish an OpenAPI document alongside implementation and contract tests.
