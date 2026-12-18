---
title: "ScreenInsets"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ScreenInsets.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ScreenInsets.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ScreenInsets
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e9478ac43d09660be98b3844df1d60f30b72bd6f8334d019b73f2554c6dec2bf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScreenInsets

Insets associated with various screen safe areas.

- **Kind:** enum

## Description

This enum specifies screen edge insets that are associated with a particular
screen safe area. The insets are relative to the **fullscreen area**, meaning
the rectangular region that encompasses all visible pixels on the screen.

*[image not included: Mobile device screen showing inset regions.]*

## Items

- **None** (value 0) — No insets are added to the fullscreen area. This mode may result in UI that is obscured or completely hidden by device notches and cutouts, so you should only use it for a [`Class.ScreenGui`](../classes/ScreenGui.md) that contains non‑interactive content like background images.
- **DeviceSafeInsets** (value 1) — Device safe area insets are added to the fullscreen area. The resulting area is guaranteed to not be occluded by any **device** screen cutouts such as the camera notch, although no inset is added for Roblox core UI elements like the top bar buttons. As a result, it's recommended that you use `CoreUISafeInsets` for a [`Class.ScreenGui`](../classes/ScreenGui.md) whose contents should remain unobscured by both device cutouts **and** core screen elements.
- **CoreUISafeInsets** (value 2) — Core UI insets are added to the `DeviceSafeInsets` area, resulting in an area guaranteed to be unobscured by both device screen cutouts and Roblox core UI elements like the top bar buttons. This mode is recommended for any [`Class.ScreenGui`](../classes/ScreenGui.md) that contains interactive and/or important UI elements such as buttons and status messages.
- **TopbarSafeInsets** (value 3) — Top bar safe area insets are added to the `DeviceSafeInsets` area, resulting in an area guaranteed to be unobscured by both device screen cutouts and Roblox core UI elements like the experience controls. Unlike `CoreUISafeInsets`, this area's position and size is dynamic and is limited to the space available within the top bar area itself, outside of `CoreUISafeInsets`. See the [`Class.GuiService.TopbarInset`](../classes/GuiService.md) property which represents the absolute size and position of the unobstructed area within the top bar space.
