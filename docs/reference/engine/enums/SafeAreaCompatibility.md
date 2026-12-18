---
title: "SafeAreaCompatibility"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SafeAreaCompatibility.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SafeAreaCompatibility.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SafeAreaCompatibility
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1536ef430e3db8b7794efa67d83febe41d13b1d4c62c4c79f8a38af5f973df69
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SafeAreaCompatibility

Describes how descendants of a [`Class.ScreenGui`](../classes/ScreenGui.md) adapt to screens with
cutouts.

- **Kind:** enum

## Description

This enum describes the automatic compatibility transformations that apply to
descendant "fullscreen" [`GuiObjects`](../classes/GuiObject.md) of a [`Class.ScreenGui`](../classes/ScreenGui.md) on
displays with screen cutouts.

## Items

- **None** (value 0) — Do not apply compatibility transformations to any descendants of the [`Class.ScreenGui`](../classes/ScreenGui.md).
- **FullscreenExtension** (value 1) — If the total area of any descendant [`Class.GuiObject`](../classes/GuiObject.md) within the [`Class.ScreenGui`](../classes/ScreenGui.md) (including any applied border or [`Class.UIStroke`](../classes/UIStroke.md)) covers the device's safe area both horizontally and vertically, its background area will be expanded to cover the fullscreen area. This expansion does **not** affect the size or position of the descendant's **content**, except in the case of [`Class.ImageLabel`](../classes/ImageLabel.md), [`Class.ImageButton`](../classes/ImageButton.md), or [`Class.VideoFrame`](../classes/VideoFrame.md) where the image/video is considered part of the background and will be expanded to fullscreen. Note that this option is intended to automatically improve the appearance of UI that was authored for screens without any cutouts. However, it's recommended that you avoid fullscreen extensions for new work; instead, use the [`ScreenInsets`](../classes/ScreenGui.md) property to specify which insets should be respected for different [`ScreenGuis`](../classes/ScreenGui.md).
