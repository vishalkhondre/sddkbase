# SC-004 contributor walkthrough record

Timed validation: contributor not involved in the refactor locates **content loading**, **search**, and **deployment** modules using `architecture-overview.md` and the conformance pack.

## Record

| Field | Value |
|-------|--------|
| `walkthrough_complete` | `no` |
| `duration_minutes` | _pending — required ≤ 30 when complete is `yes`_ |
| `participant_role` | _Schedule: developer or integrator external to conformance feature_ |
| `result` | `pending` |
| `notes` | Use `architecture-overview.md` **Module map** → `src/lib/content.ts`, **Search indexing** → `src/lib/search.ts` + browse client, **Build and deployment** → `Dockerfile` / `docker/nginx.conf.template`. |

## Sign-off

_When `walkthrough_complete` is `yes` and `duration_minutes` ≤ 30 and `result` is `pass`, SC-004 is satisfied for this cycle._
