# Aren Chrome Extension ( Browser Replay)

Purpose: attach Aren to an existing Chrome tab so the Gateway can autimate it ( via the local CDP relay server). 

## Dev / load unpacked 

1. Build/run Aren Gateway with browser control enabled.
2. Ensure the relay server is reachable at `https://127.0.0.1:21109/` (default).
3. Install the extension to a stable path:

   ```bash
   aren browser extension install
   aren browser extension path
   ```

4. Chrome → `chrome://extensions` → enable “Developer mode”.
5. “Load unpacked” → select the path printed above.
6. Pin the extension. Click the icon on a tab to attach/detach.

## Options

- `Relay port`: defaults to `21109`.
- `Gateway token`: required. Set this to `gateway.auth.token` (or `AREN_GATEWAY_TOKEN`).
