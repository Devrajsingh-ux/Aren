---
summary: "CLI reference for `aren logs` (tail gateway logs via RPC)"
read_when:
  - You need to tail Gateway logs remotely (without SSH)
  - You want JSON log lines for tooling
title: "logs"
---

# `aren logs`

Tail Gateway file logs over RPC (works in remote mode).

Related:

- Logging overview: [Logging](/logging)

## Examples

```bash
aren logs
aren logs --follow
aren logs --json
aren logs --limit 500
aren logs --local-time
aren logs --follow --local-time
```

Use `--local-time` to render timestamps in your local timezone.
