# ClawDock <!-- omit in toc -->

Stop typing `docker-compose` commands. Just type `arenock-start`.

Inspired by Simon Willison's [Running Aren in Docker](https://til.simonwillison.net/llms/aren-docker).

- [Quickstart](#quickstart)
- [Available Commands](#available-commands)
  - [Basic Operations](#basic-operations)
  - [Container Access](#container-access)
  - [Web UI \& Devices](#web-ui--devices)
  - [Setup \& Configuration](#setup--configuration)
  - [Maintenance](#maintenance)
  - [Utilities](#utilities)
- [Common Workflows](#common-workflows)
  - [Check Status and Logs](#check-status-and-logs)
  - [Set Up WhatsApp Bot](#set-up-whatsapp-bot)
  - [Troubleshooting Device Pairing](#troubleshooting-device-pairing)
  - [Fix Token Mismatch Issues](#fix-token-mismatch-issues)
  - [Permission Denied](#permission-denied)
- [Requirements](#requirements)

## Quickstart

**Install:**

```bash
mkdir -p ~/.arenock && curl -sL https://raw.githubusercontent.com/aren/aren/main/scripts/shell-helpers/arenock-helpers.sh -o ~/.arenock/arenock-helpers.sh
```

```bash
echo 'source ~/.arenock/arenock-helpers.sh' >> ~/.zshrc && source ~/.zshrc
```

**See what you get:**

```bash
arenock-help
```

On first command, ClawDock auto-detects your Aren directory:

- Checks common paths (`~/aren`, `~/workspace/aren`, etc.)
- If found, asks you to confirm
- Saves to `~/.arenock/config`

**First time setup:**

```bash
arenock-start
```

```bash
arenock-fix-token
```

```bash
arenock-dashboard
```

If you see "pairing required":

```bash
arenock-devices
```

And approve the request for the specific device:

```bash
arenock-approve <request-id>
```

## Available Commands

### Basic Operations

| Command            | Description                     |
| ------------------ | ------------------------------- |
| `arenock-start`   | Start the gateway               |
| `arenock-stop`    | Stop the gateway                |
| `arenock-restart` | Restart the gateway             |
| `arenock-status`  | Check container status          |
| `arenock-logs`    | View live logs (follows output) |

### Container Access

| Command                   | Description                                    |
| ------------------------- | ---------------------------------------------- |
| `arenock-shell`          | Interactive shell inside the gateway container |
| `arenock-cli <command>`  | Run Aren CLI commands                      |
| `arenock-exec <command>` | Execute arbitrary commands in the container    |

### Web UI & Devices

| Command                 | Description                                |
| ----------------------- | ------------------------------------------ |
| `arenock-dashboard`    | Open web UI in browser with authentication |
| `arenock-devices`      | List device pairing requests               |
| `arenock-approve <id>` | Approve a device pairing request           |

### Setup & Configuration

| Command              | Description                                       |
| -------------------- | ------------------------------------------------- |
| `arenock-fix-token` | Configure gateway authentication token (run once) |

### Maintenance

| Command            | Description                                      |
| ------------------ | ------------------------------------------------ |
| `arenock-rebuild` | Rebuild the Docker image                         |
| `arenock-clean`   | Remove all containers and volumes (destructive!) |

### Utilities

| Command              | Description                               |
| -------------------- | ----------------------------------------- |
| `arenock-health`    | Run gateway health check                  |
| `arenock-token`     | Display the gateway authentication token  |
| `arenock-cd`        | Jump to the Aren project directory    |
| `arenock-config`    | Open the Aren config directory        |
| `arenock-workspace` | Open the workspace directory              |
| `arenock-help`      | Show all available commands with examples |

## Common Workflows

### Check Status and Logs

**Restart the gateway:**

```bash
arenock-restart
```

**Check container status:**

```bash
arenock-status
```

**View live logs:**

```bash
arenock-logs
```

### Set Up WhatsApp Bot

**Shell into the container:**

```bash
arenock-shell
```

**Inside the container, login to WhatsApp:**

```bash
aren channels login --channel whatsapp --verbose
```

Scan the QR code with WhatsApp on your phone.

**Verify connection:**

```bash
aren status
```

### Troubleshooting Device Pairing

**Check for pending pairing requests:**

```bash
arenock-devices
```

**Copy the Request ID from the "Pending" table, then approve:**

```bash
arenock-approve <request-id>
```

Then refresh your browser.

### Fix Token Mismatch Issues

If you see "gateway token mismatch" errors:

```bash
arenock-fix-token
```

This will:

1. Read the token from your `.env` file
2. Configure it in the Aren config
3. Restart the gateway
4. Verify the configuration

### Permission Denied

**Ensure Docker is running and you have permission:**

```bash
docker ps
```

## Requirements

- Docker and Docker Compose installed
- Bash or Zsh shell
- Aren project (from `docker-setup.sh`)

## Development

**Test with fresh config (mimics first-time install):**

```bash
unset CLAWDOCK_DIR && rm -f ~/.arenock/config && source scripts/shell-helpers/arenock-helpers.sh
```

Then run any command to trigger auto-detect:

```bash
arenock-start
```
