# Implementation status

**Status date:** 2026-12-20  
**Overall:** foundation established; product implementation not yet complete.

This file deliberately distinguishes specification from verified implementation.

| Capability                                  | Status          | Evidence / next work                   |
| ------------------------------------------- | --------------- | -------------------------------------- |
| Product scope and architecture              | Documented      | README and architecture docs           |
| Monorepo conventions                        | Initialised     | Root manifests and contribution guide  |
| API authentication and tenant isolation     | Not implemented | Milestone 1                            |
| Monitor CRUD and check scheduling           | Not implemented | Milestone 2                            |
| HTTP/DNS/TCP execution                      | Not implemented | Milestone 2                            |
| Multi-probe outage verification             | Specified only  | Milestone 3                            |
| Incident lifecycle                          | Specified only  | Milestone 3                            |
| PWA dashboard and push notifications        | Not implemented | Milestone 4                            |
| Go server agent                             | Not implemented | Milestone 5                            |
| Network/database integrations               | Not implemented | Milestone 6                            |
| Public status pages and commercial controls | Not implemented | Milestone 7                            |
| Production infrastructure / deployment      | Not provisioned | Requires environment and cost approval |

## Completion rule

A row moves to implemented only after source exists, automated checks pass, security-sensitive behaviour has tests, and the evidence is linked from the relevant pull request. A design document or placeholder does not count as a working feature.
