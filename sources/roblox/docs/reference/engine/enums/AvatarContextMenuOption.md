---
title: "AvatarContextMenuOption"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarContextMenuOption.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarContextMenuOption.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarContextMenuOption
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0b96eb2ed45a639a386cf657b10b2738b5d956a67072c3f7f745c5978337a8b4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarContextMenuOption

Options for the Avatar Context Menu, a menu that allows users to interact with
other players' characters in an experience.

- **Kind:** enum

## Description

Options for the [Avatar Context Menu](../../../players/avatar-context-menu.md)
(ACM), a menu that allows users to interact with other players' characters in
an experience. Pass these values to [`Class.StarterGui:SetCore()`](../classes/StarterGui.md) with the
`"AddAvatarContextMenuOption"` or `"RemoveAvatarContextMenuOption"` options to
add or remove default actions from the menu.

## Items

- **Friend** (value 0) — Sends a friend request to the selected user.
- **Chat** (value 1) — Opens a private conversation with the selected user in the in-game chat.
- **Emote** (value 2) — Plays a wave emote animation directed at the selected user.
- **InspectMenu** (value 3) — Opens the Avatar Inspect Menu to view the selected user's avatar and equipped items.
