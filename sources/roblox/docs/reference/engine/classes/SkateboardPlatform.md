---
title: "SkateboardPlatform"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SkateboardPlatform.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SkateboardPlatform.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SkateboardPlatform
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 20f39a459a4f73063feff0e43aa40616896c45bf5cec2f06143a240f9d5f652a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SkateboardPlatform

A SkateboardPlatform can be used to create a skateboard. When characters get
on a skateboard, they are stuck to it until they press the escape key. Until
then, the character uses skateboard animations and travels faster than a
walking character.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Part
- **Tags:** Deprecated
- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer supported
by Roblox. Developers looking to create skateboards or similar vehicles are
advised to program their own systems. Additionally, the [`Class.VehicleSeat`](VehicleSeat.md)
object can be used to quickly create simple vehicles.

## Description

A SkateboardPlatform can be used to create a skateboard. When characters get
on a skateboard, they are stuck to it until they press the escape key. Until
then, the character uses skateboard animations and travels faster than a
walking character.

## Properties

### SkateboardPlatform.Controller

The SkateboardPlatform's active SkateboardController.

The SkateboardPlatform's active SkateboardController.

- **Type:** `SkateboardController`
- **Tags:** ReadOnly, NotReplicated
- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### SkateboardPlatform.ControllingHumanoid

The [`Class.Humanoid`](Humanoid.md) that is controlling the SkateboardPlatform.

The [`Class.Humanoid`](Humanoid.md) that is controlling the SkateboardPlatform.

- **Type:** `Humanoid`
- **Tags:** ReadOnly, NotReplicated
- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### SkateboardPlatform.Steer

The direction of movement, tied to the keys A and D. Must be 1 (right), 0
(straight), or -1 (left). Will refresh back to 0 unless constantly set.

The direction of movement, tied to the keys A and D. Must be 1 (right), 0
(straight), or -1 (left). Will refresh back to 0 unless constantly set.

- **Type:** `int`
- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SkateboardPlatform.StickyWheels

If true, wheels won't roll without user input.

If true, wheels won't roll without user input.

- **Type:** `boolean`
- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SkateboardPlatform.Throttle

The direction of movement, tied to the keys W and S. Must be an integer 1
(forward), 0 (null), or -1 (reverse). Will refresh back to 0 unless
constantly set.

The direction of movement, tied to the keys W and S. Must be an integer 1
(forward), 0 (null), or -1 (reverse). Will refresh back to 0 unless
constantly set.

- **Type:** `int`
- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### SkateboardPlatform:ApplySpecificImpulse

Adds ''impulseWorld'' to the SkateboardPlatform's
[`Class.BasePart.Velocity`](BasePart.md).

Adds ''impulseWorld'' to the SkateboardPlatform's
[`Class.BasePart.Velocity`](BasePart.md).

- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `impulseWorld` (`Vector3`)

**Returns**

- `()`

## Events

### SkateboardPlatform.Equipped

Fired when the skateboard is equipped.

Fired when the skateboard is equipped.

- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** None
- **capabilities:** Basic

**Parameters**

- `humanoid` (`Instance`) — The [`Class.Humanoid`](Humanoid.md) associated with the character equipping the skateboard.
- `skateboardController` (`Instance`) — The [`Class.SkateboardController`](SkateboardController.md).

### SkateboardPlatform.equipped

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of [`Class.SkateboardPlatform.Equipped`](SkateboardPlatform.md)
which has also been deprecated. Neither event should be used in new work.
- **security:** None
- **capabilities:** Basic

**Parameters**

- `humanoid` (`Instance`)
- `skateboardController` (`Instance`)

### SkateboardPlatform.MoveStateChanged

Fired when the SkateboardPlatform's
[`Class.SkateboardPlatform.ControllingHumanoid`](SkateboardPlatform.md) changes the force being
used on the SkateboardPlatform.

Fired when the SkateboardPlatform's
[`Class.SkateboardPlatform.ControllingHumanoid`](SkateboardPlatform.md) changes the force being
used on the SkateboardPlatform.

- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** None
- **capabilities:** Basic

**Parameters**

- `newState` (`MoveState`) — The new [`Enum.MoveState`](../enums/MoveState.md).
- `oldState` (`MoveState`) — The old [`Enum.MoveState`](../enums/MoveState.md).

### SkateboardPlatform.Unequipped

Fired whenever the skateboard is unequipped.

Fired whenever the skateboard is unequipped.

- **Deprecated:** The SkateboardPlatform object has been deprecated and is no longer
supported by Roblox. Developers looking to create skateboards or similar
vehicles are advised to program their own systems. Additionally, the
[`Class.VehicleSeat`](VehicleSeat.md) object can be used to quickly create simple vehicles.
- **security:** None
- **capabilities:** Basic

**Parameters**

- `humanoid` (`Instance`) — The [`Class.Humanoid`](Humanoid.md) associated with the character that unequipped the skateboard.

### SkateboardPlatform.unequipped

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of
[`Class.SkateboardPlatform.Unequipped`](SkateboardPlatform.md) which has also been deprecated.
Neither event should be used in new work.
- **security:** None
- **capabilities:** Basic

**Parameters**

- `humanoid` (`Instance`)
