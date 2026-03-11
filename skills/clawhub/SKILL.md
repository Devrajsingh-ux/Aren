---
name: arenhub
description: Use the ArenHub CLI to search, install, update, and publish agent skills from arenhub.com. Use when you need to fetch new skills on the fly, sync installed skills to latest or a specific version, or publish new/updated skill folders with the npm-installed arenhub CLI.
metadata:
  {
    "aren":
      {
        "requires": { "bins": ["arenhub"] },
        "install":
          [
            {
              "id": "node",
              "kind": "node",
              "package": "arenhub",
              "bins": ["arenhub"],
              "label": "Install ArenHub CLI (npm)",
            },
          ],
      },
  }
---

# ArenHub CLI

Install

```bash
npm i -g arenhub
```

Auth (publish)

```bash
arenhub login
arenhub whoami
```

Search

```bash
arenhub search "postgres backups"
```

Install

```bash
arenhub install my-skill
arenhub install my-skill --version 1.2.3
```

Update (hash-based match + upgrade)

```bash
arenhub update my-skill
arenhub update my-skill --version 1.2.3
arenhub update --all
arenhub update my-skill --force
arenhub update --all --no-input --force
```

List

```bash
arenhub list
```

Publish

```bash
arenhub publish ./my-skill --slug my-skill --name "My Skill" --version 1.2.0 --changelog "Fixes + docs"
```

Notes

- Default registry: https://arenhub.com (override with ARENHUB_REGISTRY or --registry)
- Default workdir: cwd (falls back to Aren workspace); install dir: ./skills (override with --workdir / --dir / ARENHUB_WORKDIR)
- Update command hashes local files, resolves matching version, and upgrades to latest unless --version is set
