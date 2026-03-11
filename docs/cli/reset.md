---
summary: "CLI reference for `aren reset` (reset local state/config)"
read_when:
  - You want to wipe local state while keeping the CLI installed
  - You want a dry-run of what would be removed
title: "reset"
---

# `aren reset`

Reset local config/state (keeps the CLI installed).

```bash
aren backup create
aren reset
aren reset --dry-run
aren reset --scope config+creds+sessions --yes --non-interactive
```

Run `aren backup create` first if you want a restorable snapshot before removing local state.
