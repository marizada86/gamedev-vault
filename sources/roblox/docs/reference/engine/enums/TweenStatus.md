---
title: "TweenStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TweenStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TweenStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TweenStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9334f9fc889d33d1a19d9122a4b2dcfa7c16c0b86678d4750f2bd34c7b1e7f34
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TweenStatus

The completion status of a [`Class.GuiObject`](../classes/GuiObject.md) tween function.

- **Kind:** enum

## Description

Describes the completion status of a [`Class.GuiObject`](../classes/GuiObject.md) tween function.

Passed as an argument to the callback function provided to
[`Class.GuiObject:TweenPosition()`](../classes/GuiObject.md), [`Class.GuiObject:TweenSize()`](../classes/GuiObject.md), and
[`Class.GuiObject:TweenSizeAndPosition()`](../classes/GuiObject.md).

Not to be confused for [`Enum.PlaybackState`](PlaybackState.md) which is used with
[`Class.TweenService`](../classes/TweenService.md).

## Items

- **Canceled** (value 0) — The tween was cancelled before completion.
- **Completed** (value 1) — The Tween has successfully completed.
