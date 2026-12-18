---
title: "HumanoidStateType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/HumanoidStateType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/HumanoidStateType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/HumanoidStateType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 39416d1bf1156c3caa89b983b6e0218586729cb6851689e13bdaeab32d40ac71
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HumanoidStateType

Describes the physics control states within the Humanoid.

- **Kind:** enum

## Description

Identifies, reads and sets the physics control state of a [`Class.Humanoid`](../classes/Humanoid.md).
[`Class.Humanoid:GetState()`](../classes/Humanoid.md) and [`Class.Humanoid:ChangeState()`](../classes/Humanoid.md) methods, as
well as the [`Class.Humanoid.StateChanged`](../classes/Humanoid.md) event currently use this Enum.

Some states only allow manual setting, and allow a developer to make the
Humanoid relinquish control of its character.

When altering the Humanoid of a player, this should be done from a
[`Class.LocalScript`](../classes/LocalScript.md) ran by that player on their local client. Certain states
only work when set by the owner process (client or server). (Dead for example)

## Items

- **FallingDown** (value 0) — The Humanoid has been tripped, and will attempt to get up in a few moments.
- **Ragdoll** (value 1) — (Deprecated) The Humanoid has been hit by a fast moving object (uncontrolled falling). _The Humanoid can recover from this._ This state has to be set and unset manually using [`Class.Humanoid:ChangeState()`](../classes/Humanoid.md).
- **GettingUp** (value 2) — The Humanoid is getting back on their feet after FallingDown or Ragdoll.
- **Jumping** (value 3) — The Humanoid just jumped. (Check [`Class.Humanoid.Jump`](../classes/Humanoid.md)). This state lasts only briefly. This state normally transitions into either Landed, if on the ground, or Freefall, if still in the air.
- **Swimming** (value 4) — The Humanoid is currently swimming in [`Class.Terrain`](../classes/Terrain.md) water.
- **Freefall** (value 5) — The Humanoid is currently freefalling (jumped from a height or fell off a ledge).
- **Flying** (value 6) — When set, the Humanoid won't be animated, as with the [`Class.Humanoid.PlatformStand`](../classes/Humanoid.md) property. This state lasts as long as the player flies.
- **Landed** (value 7) — The Humanoid touched the ground after a Freefall. This state lasts only briefly.
- **Running** (value 8) — Currently running while on the ground.
- **RunningNoPhysics** (value 10) — (Deprecated) Currently running and not near other physical objects.
- **StrafingNoPhysics** (value 11) — Not currently used with default Humanoid. Cannot be set with [`Class.Humanoid:ChangeState()`](../classes/Humanoid.md).
- **Climbing** (value 12) — The Humanoid is climbing (e.g. up a [`Class.TrussPart`](../classes/TrussPart.md) or ladder).
- **Seated** (value 13) — The Humanoid is currently sitting in a Seat or VehicleSeat. Check the [`Class.Humanoid.Sit`](../classes/Humanoid.md) property.
- **PlatformStanding** (value 14) — The Humanoid is platformstanding. Check the [`Class.Humanoid.PlatformStand`](../classes/Humanoid.md) property.
- **Dead** (value 15) — The Humanoid died. Changing a Humanoid's state to this state will kill it.
- **Physics** (value 16) — The Humanoid doesn't apply any force on its own and will not automatically transition to any other state. This state has to be set and unset manually using [`Class.Humanoid:ChangeState()`](../classes/Humanoid.md).
- **None** (value 18) — Unusable placeholder in case an unknown state gets triggered internally.
