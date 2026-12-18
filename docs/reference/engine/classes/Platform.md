---
title: "Platform"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Platform.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Platform.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Platform
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f1a97c9b41de2010d1c16c4e347321a54a008661d0029d89381220018cf1702f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Platform

Historically a form of [`Class.Seat`](Seat.md) that wouldn't place the player in a
sitting pose. This object is no longer create-able and cannot be used by
developers.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Part
- **Tags:** NotCreatable
- **Deprecated:** Historically a form of [`Class.Seat`](Seat.md) that wouldn't place the player in a
sitting pose. This object is no longer create-able and cannot be used by
developers.

## Description

The Platform object creates a brick that when touched by a [`Class.Player`](Player.md) will
anchor their torso to the brick. This allows for the creation of vehicles that
players can stand in and not be flung about the cabin/deck of the vehicle.

The Platform is almost identical to the [`Class.Seat`](Seat.md) object, except that
instead of sitting down the player will be standing while locked in place.
Good for ships.

The Platform object is very useful for making people's characters staying in
one spot while they move around, such as a ship or truck. When a player
touches the Platform a [`Class.Weld`](Weld.md) constraint is created, so they are
'attached' to the Platform and can't move until that weld is broken. It can be
removed by hitting the spacebar, when the player jumps to exit the Platform.
