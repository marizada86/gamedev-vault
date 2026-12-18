---
title: "DraggerMovementMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DraggerMovementMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DraggerMovementMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DraggerMovementMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3c1d73e854f3389a3e223b0d198600380f086208d6d4700e40ddc6bbcfe97014
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DraggerMovementMode

Controls whether [`Class.DraggerService`](../classes/DraggerService.md) moves parts geometrically or with
physics simulation during Studio drag operations.

- **Kind:** enum

## Description

Controls whether Studio's drag tool moves parts by directly setting their
positions and orientations ([`Enum.DraggerMovementMode.Geometric`](DraggerMovementMode.md)) or by
simulating physics and respecting [`Constraints`](../classes/Constraint.md) during the
drag ([`Enum.DraggerMovementMode.Physical`](DraggerMovementMode.md)). The active mode is set via
[`Class.DraggerService.DraggerMovementMode`](../classes/DraggerService.md), which defaults to
[`Enum.DraggerMovementMode.Geometric`](DraggerMovementMode.md).

## Items

- **Geometric** (value 0) — Parts are moved by directly updating their position and orientation, ignoring physics and constraints.
- **Physical** (value 1) — Parts are moved by applying physics impulses, so constraints and collisions are respected during the drag.
