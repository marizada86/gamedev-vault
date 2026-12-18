---
title: "AppLifecycleManagerState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AppLifecycleManagerState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AppLifecycleManagerState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AppLifecycleManagerState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4fa365f89c4fecd7e43f83d6a25ecf8ca7fcac6188ff0efd2bb64d27481b126e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AppLifecycleManagerState

Describes the current lifecycle state of the Roblox application as reported by
`AppLifecycleObserverService:GetCurrentState()`.

- **Kind:** enum

## Description

Reports the application lifecycle state returned by
`AppLifecycleObserverService:GetCurrentState()` and related events.
Transitions follow [`Enum.AppLifecycleManagerState.Detached`](AppLifecycleManagerState.md) →
[`Enum.AppLifecycleManagerState.Active`](AppLifecycleManagerState.md) →
[`Enum.AppLifecycleManagerState.Inactive`](AppLifecycleManagerState.md) →
[`Enum.AppLifecycleManagerState.Hidden`](AppLifecycleManagerState.md) →
[`Enum.AppLifecycleManagerState.Detached`](AppLifecycleManagerState.md); intermediate states are traversed
automatically when the application jumps between non-adjacent states.

## Items

- **Detached** (value 0) — The application has not yet started or is shutting down. This is the initial state before the lifecycle manager is created and the final state entered during application termination.
- **Active** (value 1) — The application is in the foreground and has input focus. This is the normal running state where the user is actively interacting with the experience.
- **Inactive** (value 2) — The application is visible but does not have input focus. On iOS this occurs during transitions such as incoming calls or notification center pull-down; on macOS it corresponds to the application resigning active status.
- **Hidden** (value 3) — The application is fully in the background and not visible to the user. On mobile platforms this corresponds to the app being backgrounded; on desktop it corresponds to the window being minimized or fully occluded.
