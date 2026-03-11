import { describe, expect, it } from "vitest";
import { resolveIrcInboundTarget } from "./monitor.js";

describe("irc monitor inbound target", () => {
  it("keeps channel target for group messages", () => {
    expect(
      resolveIrcInboundTarget({
        target: "#aren",
        senderNick: "alice",
      }),
    ).toEqual({
      isGroup: true,
      target: "#aren",
      rawTarget: "#aren",
    });
  });

  it("maps DM target to sender nick and preserves raw target", () => {
    expect(
      resolveIrcInboundTarget({
        target: "aren-bot",
        senderNick: "alice",
      }),
    ).toEqual({
      isGroup: false,
      target: "alice",
      rawTarget: "aren-bot",
    });
  });

  it("falls back to raw target when sender nick is empty", () => {
    expect(
      resolveIrcInboundTarget({
        target: "aren-bot",
        senderNick: " ",
      }),
    ).toEqual({
      isGroup: false,
      target: "aren-bot",
      rawTarget: "aren-bot",
    });
  });
});
