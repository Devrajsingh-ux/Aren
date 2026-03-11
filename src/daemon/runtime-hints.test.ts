import { describe, expect, it } from "vitest";
import { buildPlatformRuntimeLogHints, buildPlatformServiceStartHints } from "./runtime-hints.js";

describe("buildPlatformRuntimeLogHints", () => {
  it("renders launchd log hints on darwin", () => {
    expect(
      buildPlatformRuntimeLogHints({
        platform: "darwin",
        env: {
          AREN_STATE_DIR: "/tmp/aren-state",
          AREN_LOG_PREFIX: "gateway",
        },
        systemdServiceName: "aren-gateway",
        windowsTaskName: "Aren Gateway",
      }),
    ).toEqual([
      "Launchd stdout (if installed): /tmp/aren-state/logs/gateway.log",
      "Launchd stderr (if installed): /tmp/aren-state/logs/gateway.err.log",
    ]);
  });

  it("renders systemd and windows hints by platform", () => {
    expect(
      buildPlatformRuntimeLogHints({
        platform: "linux",
        systemdServiceName: "aren-gateway",
        windowsTaskName: "Aren Gateway",
      }),
    ).toEqual(["Logs: journalctl --user -u aren-gateway.service -n 200 --no-pager"]);
    expect(
      buildPlatformRuntimeLogHints({
        platform: "win32",
        systemdServiceName: "aren-gateway",
        windowsTaskName: "Aren Gateway",
      }),
    ).toEqual(['Logs: schtasks /Query /TN "Aren Gateway" /V /FO LIST']);
  });
});

describe("buildPlatformServiceStartHints", () => {
  it("builds platform-specific service start hints", () => {
    expect(
      buildPlatformServiceStartHints({
        platform: "darwin",
        installCommand: "aren gateway install",
        startCommand: "aren gateway",
        launchAgentPlistPath: "~/Library/LaunchAgents/com.aren.gateway.plist",
        systemdServiceName: "aren-gateway",
        windowsTaskName: "Aren Gateway",
      }),
    ).toEqual([
      "aren gateway install",
      "aren gateway",
      "launchctl bootstrap gui/$UID ~/Library/LaunchAgents/com.aren.gateway.plist",
    ]);
    expect(
      buildPlatformServiceStartHints({
        platform: "linux",
        installCommand: "aren gateway install",
        startCommand: "aren gateway",
        launchAgentPlistPath: "~/Library/LaunchAgents/com.aren.gateway.plist",
        systemdServiceName: "aren-gateway",
        windowsTaskName: "Aren Gateway",
      }),
    ).toEqual([
      "aren gateway install",
      "aren gateway",
      "systemctl --user start aren-gateway.service",
    ]);
  });
});
