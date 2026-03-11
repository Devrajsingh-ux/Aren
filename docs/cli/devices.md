---
summary: "CLI reference for `aren devices` (device pairing + token rotation/revocation)"
read_when:
  - You are approving device pairing requests
  - You need to rotate or revoke device tokens
title: "devices"
---

# `aren devices`

Manage device pairing requests and device-scoped tokens.

## Commands

### `aren devices list`

List pending pairing requests and paired devices.

```
aren devices list
aren devices list --json
```

### `aren devices remove <deviceId>`

Remove one paired device entry.

```
aren devices remove <deviceId>
aren devices remove <deviceId> --json
```

### `aren devices clear --yes [--pending]`

Clear paired devices in bulk.

```
aren devices clear --yes
aren devices clear --yes --pending
aren devices clear --yes --pending --json
```

### `aren devices approve [requestId] [--latest]`

Approve a pending device pairing request. If `requestId` is omitted, Aren
automatically approves the most recent pending request.

```
aren devices approve
aren devices approve <requestId>
aren devices approve --latest
```

### `aren devices reject <requestId>`

Reject a pending device pairing request.

```
aren devices reject <requestId>
```

### `aren devices rotate --device <id> --role <role> [--scope <scope...>]`

Rotate a device token for a specific role (optionally updating scopes).

```
aren devices rotate --device <deviceId> --role operator --scope operator.read --scope operator.write
```

### `aren devices revoke --device <id> --role <role>`

Revoke a device token for a specific role.

```
aren devices revoke --device <deviceId> --role node
```

## Common options

- `--url <url>`: Gateway WebSocket URL (defaults to `gateway.remote.url` when configured).
- `--token <token>`: Gateway token (if required).
- `--password <password>`: Gateway password (password auth).
- `--timeout <ms>`: RPC timeout.
- `--json`: JSON output (recommended for scripting).

Note: when you set `--url`, the CLI does not fall back to config or environment credentials.
Pass `--token` or `--password` explicitly. Missing explicit credentials is an error.

## Notes

- Token rotation returns a new token (sensitive). Treat it like a secret.
- These commands require `operator.pairing` (or `operator.admin`) scope.
- `devices clear` is intentionally gated by `--yes`.
- If pairing scope is unavailable on local loopback (and no explicit `--url` is passed), list/approve can use a local pairing fallback.
