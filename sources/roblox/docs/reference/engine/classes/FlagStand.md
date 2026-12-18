---
title: "FlagStand"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FlagStand.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FlagStand.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FlagStand
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 75fd91c352f032963246d55c5ce58708ce6960291f867c5b2d37e4afa2189380
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FlagStand

The FlagStand object helps you make 'capture the flag' style games.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Part
- **Tags:** Deprecated
- **Deprecated:** The FlagStand and Flag are deprecated objects that were used to make 'capture
the flag' style games. Developers are advised to design their own systems
which will be more flexible and reliable.

## Description

The [`Class.Flag`](Flag.md) and [`Class.FlagStand`](FlagStand.md) objects allow you to make 'Capture the
Flag' style games quickly.

## Properties

### FlagStand.TeamColor

The Team that owns the [`Class.FlagStand`](FlagStand.md). Corresponds with the TeamColors
in the [`Class.Teams`](Teams.md) service.

The Team that owns the [`Class.FlagStand`](FlagStand.md). Corresponds with the TeamColors
in the [`Class.Teams`](Teams.md) service.

The [`Class.Flag`](Flag.md) and [`Class.FlagStand`](FlagStand.md) objects were created to allow
developers to make 'capture the flag' style games quickly.

- **Type:** `BrickColor`
- **Deprecated:** This property was a part of the now deprecated [`Class.Flag`](Flag.md) service. It
should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Events

### FlagStand.FlagCaptured

Fires when a player bearing an opposing flag, and having the same
[`Class.Player.TeamColor`](Player.md) as the stand, touches the [`Class.FlagStand`](FlagStand.md).

This event fires when a player bearing an opposing flag, and having the
same [`Class.Player.TeamColor`](Player.md) as the stand, touches the [`Class.FlagStand`](FlagStand.md).

The [`Class.Flag`](Flag.md) and [`Class.FlagStand`](FlagStand.md) objects were created to allow
developers to make 'capture the flag' style games quickly.

- **Deprecated:** This event was a part of the now deprecated [`Class.Flag`](Flag.md) service. It
should not be used in new work.
- **security:** None
- **capabilities:** Basic

**Parameters**

- `player` (`Instance`)
