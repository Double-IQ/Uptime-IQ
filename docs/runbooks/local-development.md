# Local development runbook

## Prerequisites

- Node.js 20.11 or later
- pnpm 9 or later
- Docker Engine and Docker Compose plugin

## Start local dependencies

From the repository root:

```sh
docker compose -f infrastructure/docker/compose.yaml up -d
```

The compose file binds service ports to loopback only. Its credentials are disposable local-development values and must never be reused in a deployed environment.

## Start the API

```sh
pnpm install
pnpm --filter @uptimeiq/api dev
```

Check the API health endpoint:

```sh
curl --fail http://127.0.0.1:3001/api/v1/health
```

Expected response includes `"status":"ok"` and `"service":"uptimeiq-api"`.

## Stop local dependencies

```sh
docker compose -f infrastructure/docker/compose.yaml down
```

Use `down -v` only when you intentionally want to delete local database and metrics volumes.
