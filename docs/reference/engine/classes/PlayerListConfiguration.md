---
title: "PlayerListConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PlayerListConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PlayerListConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PlayerListConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a8ceeca17cc32b4ecfe672703c282ec7924dde71cab677ba13aca194386238e3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerListConfiguration

Controls the built-in player list, the [`Class.CoreGui`](CoreGui.md) element that displays
the players currently in the experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BaseCoreGuiConfiguration
- **Tags:** NotCreatable, NotReplicated

## Description

[`Class.PlayerListConfiguration`](PlayerListConfiguration.md) is the per-element configuration object that
controls the built-in player list — the [`Class.CoreGui`](CoreGui.md) element that displays
the players currently in the experience. It's created automatically as a child
of the [`Class.CoreGuiConfiguration`](CoreGuiConfiguration.md) service and is reached through
[`Class.CoreGuiConfiguration.PlayerListConfiguration`](CoreGuiConfiguration.md).

It inherits [`Enabled`](BaseCoreGuiConfiguration.md) to toggle whether
the player list is displayed, and adds
[`Open`](PlayerListConfiguration.md) to control whether the list is
currently open.

## Properties

### PlayerListConfiguration.Open

Determines whether the built-in player list is currently open.

When `true`, the built-in player list is open and shown to the player;
when `false`, the list is closed. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
