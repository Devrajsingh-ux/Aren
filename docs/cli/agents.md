---
summary: "CLI reference for `aren agents` (list/add/delete/bindings/bind/unbind/set identity)"
read_when:
  - You want multiple isolated agents (workspaces + routing + auth)
title: "agents"
---

# `aren agents`

Manage isolated agents (workspaces + auth + routing).

Related:

- Multi-agent routing: [Multi-Agent Routing](/concepts/multi-agent)
- Agent workspace: [Agent workspace](/concepts/agent-workspace)

## Examples

```bash
aren agents list
aren agents add work --workspace ~/.aren/workspace-work
aren agents bindings
aren agents bind --agent work --bind telegram:ops
aren agents unbind --agent work --bind telegram:ops
aren agents set-identity --workspace ~/.aren/workspace --from-identity
aren agents set-identity --agent main --avatar avatars/aren.png
aren agents delete work
```

## Routing bindings

Use routing bindings to pin inbound channel traffic to a specific agent.

List bindings:

```bash
aren agents bindings
aren agents bindings --agent work
aren agents bindings --json
```

Add bindings:

```bash
aren agents bind --agent work --bind telegram:ops --bind discord:guild-a
```

If you omit `accountId` (`--bind <channel>`), Aren resolves it from channel defaults and plugin setup hooks when available.

### Binding scope behavior

- A binding without `accountId` matches the channel default account only.
- `accountId: "*"` is the channel-wide fallback (all accounts) and is less specific than an explicit account binding.
- If the same agent already has a matching channel binding without `accountId`, and you later bind with an explicit or resolved `accountId`, Aren upgrades that existing binding in place instead of adding a duplicate.

Example:

```bash
# initial channel-only binding
aren agents bind --agent work --bind telegram

# later upgrade to account-scoped binding
aren agents bind --agent work --bind telegram:ops
```

After the upgrade, routing for that binding is scoped to `telegram:ops`. If you also want default-account routing, add it explicitly (for example `--bind telegram:default`).

Remove bindings:

```bash
aren agents unbind --agent work --bind telegram:ops
aren agents unbind --agent work --all
```

## Identity files

Each agent workspace can include an `IDENTITY.md` at the workspace root:

- Example path: `~/.aren/workspace/IDENTITY.md`
- `set-identity --from-identity` reads from the workspace root (or an explicit `--identity-file`)

Avatar paths resolve relative to the workspace root.

## Set identity

`set-identity` writes fields into `agents.list[].identity`:

- `name`
- `theme`
- `emoji`
- `avatar` (workspace-relative path, http(s) URL, or data URI)

Load from `IDENTITY.md`:

```bash
aren agents set-identity --workspace ~/.aren/workspace --from-identity
```

Override fields explicitly:

```bash
aren agents set-identity --agent main --name "Aren" --emoji "🦞" --avatar avatars/aren.png
```

Config sample:

```json5
{
  agents: {
    list: [
      {
        id: "main",
        identity: {
          name: "Aren",
          theme: "space lobster",
          emoji: "🦞",
          avatar: "avatars/aren.png",
        },
      },
    ],
  },
}
```
