# Contributing

## Workflow

1. Start from an up-to-date `main`.
2. Create a focused branch using `feat/`, `fix/`, `docs/` or `chore/`.
3. Keep changes within the stated issue/milestone and avoid unrelated refactors.
4. Add or update tests and documentation with behaviour changes.
5. Run the checks relevant to the changed workspace.
6. Open a pull request against `main`; do not bypass required reviews or checks.

## Quality expectations

- TypeScript must remain strict; do not silence errors with broad `any`, blanket ignores or disabled compiler flags.
- Go code must be formatted with `gofmt` and tested with `go test ./...`.
- Validate all external input at system boundaries.
- Use structured logs; never log passwords, tokens, raw secrets or sensitive payloads.
- Database changes require forward migrations and a rollback/recovery note.
- New background work must define retry, idempotency, timeout and dead-letter behaviour.
- Monitoring and incident transitions must be deterministic and covered by tests.

## Local setup

Install Node.js 20.11+ and pnpm 9+, then run:

```sh
pnpm install
pnpm typecheck
pnpm test
pnpm lint
```

Some commands will become fully available as their workspaces are implemented. Do not treat a skipped empty workspace as proof of application correctness.

## Environments

Local development must use non-production credentials and isolated data. Provisioning cloud resources, enabling paid services, adding external integrations or deploying production workloads requires explicit approval.
