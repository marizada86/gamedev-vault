---
title: "BrowserService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BrowserService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BrowserService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BrowserService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 68d88fb67e277b715f2a91b9cf0b62f09465c2700120d0c6504615bc4900d696
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BrowserService

Bridges the Roblox client to its native web browser or WebView.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

This service is reserved for Roblox's own code and isn't accessible from
experience scripts.

`BrowserService` bridges the Roblox client to its native web browser or
embedded WebView. It opens browser windows and native overlays, runs
JavaScript inside the resulting WebView, and relays messages to and from the
web-side hybrid bridge (`window.Roblox.Hybrid`).

`OpenBrowserWindow` opens a URL only if it is allowlisted (a Roblox site, a
`youtube.com/watch` page, or a `stripe.com` or `vnggames.com` subdomain);
otherwise the request is rejected. `OpenNativeOverlay` opens a native overlay
for Roblox URLs only. `SendCommand` forwards a JSON command to the WebView,
`ExecuteJavaScript` evaluates a script inside it, and `CloseBrowserWindow`
closes it. `OpenWeChatAuthWindow` launches the Tencent (WeChat) authentication
flow, while `ReturnToJavaScript` and `EmitHybridEvent` invoke callbacks and
dispatch events on the web-side hybrid bridge. Signals such as
`BrowserWindowClosed`, `BrowserWindowWillNavigate`, `JavaScriptCallback`, and
`AuthCookieCopiedToEngine` report WebView activity back to the client.
