---
title: "Backpack"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Backpack.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Backpack.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Backpack
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1cf333c3ff4903758be55ebad4cc18e2facd56729376d54676e403f9c3ad6b52
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Backpack

A container object that holds a player's inventory. Any [`Class.Tool`](Tool.md) in a
player's `Backpack` will be displayed in their inventory at the bottom of the
screen.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Backpack-Give-Tool, Backpack-Overview

## Description

[`Class.Tool`](Tool.md) objects in the `Backpack` container make up the player's
inventory and display as icon buttons at the bottom of the screen. See
[in‑game tools](../../../players/tools.md) for more information.

When a player's character spawns, the contents of [`Class.StarterPack`](StarterPack.md) and the
player's [`Class.StarterGear`](StarterGear.md) clone to `Backpack`. When the character dies, the
client destroys the `Backpack` and replaces it with a new one, populated again
with the contents of [`Class.StarterPack`](StarterPack.md) and [`Class.StarterGear`](StarterGear.md).

To disable the default Roblox inventory GUI and replace it with your own, call
[`Class.StarterGui:SetCoreGuiEnabled()`](StarterGui.md) in a [`Class.LocalScript`](LocalScript.md) as outlined in
[disable&nbsp;default&nbsp;UI](../../../players/disable-ui.md).

`Backpack` can be accessed from both the client and the server:
