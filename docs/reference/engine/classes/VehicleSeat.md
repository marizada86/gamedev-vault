---
title: "VehicleSeat"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VehicleSeat.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VehicleSeat.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VehicleSeat
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 43ebe604d8a6e296a5522d144418aee2ae9722f4ed829ecb361d52691de58396
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VehicleSeat

A seat object that can be used to control a vehicle.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BasePart

## Description

The `VehicleSeat` objects welds a player to the seat when the player touches
the seat. It then forwards the movement inputs to any connected motor joints,
allowing control of a vehicle.

While `VehicleSeat` is great for making simple vehicles they do have some
limitations. Movement control will only detect motors connected directly to
the vehicle seat, or through another rigid connection. This means that if you
have a wheel connected to a beam which is then welded to the seat it will work
fine, however if you have the wheel connected to a part, which is connected by
a hinge to the rest of the car, it will not work.

## Properties

### VehicleSeat.AreHingesDetected

Displays how many hinges are detected by the `VehicleSeat`. Useful for
debugging vehicle designs.

Displays how many hinges are detected by the `VehicleSeat`. Useful for
debugging vehicle designs.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic, AvatarBehavior

### VehicleSeat.Disabled

Toggles whether the `VehicleSeat` is active or not.

Toggles whether the `VehicleSeat` is active or not. If the seat is
disabled, it will not automatically weld a character to it on collision
and will not allow a character to control the connected vehicle.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### VehicleSeat.HeadsUpDisplay

If `true`, a UI speed bar will be displayed on screen that tells you what
speed the vehicle is moving at.

If `true`, a UI speed bar will be displayed on screen that tells you what
speed the vehicle is moving at.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior

### VehicleSeat.MaxSpeed

The maximum speed that can be attained.

The maximum speed that can be attained.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### VehicleSeat.Occupant

The [`Class.Humanoid`](Humanoid.md) that is sitting in the seat.

The [`Class.Humanoid`](Humanoid.md) that is sitting in the seat.

- **Type:** `Humanoid`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### VehicleSeat.Steer

The direction of movement, tied to left and right movement inputs.

The direction of movement, tied to left and right movement inputs. Can be
either `1` (right), `0` (straight), or `-1` (left). Will refresh back to
`0` unless constantly set.

- **Type:** `int`
- **Tags:** NotReplicated
- **Deprecated:** This property is no longer replicated and has been deprecated in favor of
[`SteerFloat`](VehicleSeat.md) which is a float variant and
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### VehicleSeat.SteerFloat

The left-to-right movement float, tied to left and right movement inputs.

The left-to-right movement float, tied to left and right movement inputs.
Can range between `1` (right) and `-1` (left). Will refresh back to `0`
(straight) unless constantly set.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### VehicleSeat.Throttle

The direction of throttle, tied to forward and backward movement inputs.

The direction of throttle, tied to forward and backward movement inputs.
Can be either `1` (forward), `0` (null), or `-1` (reverse). Will refresh
back to `0` unless constantly set.

- **Type:** `int`
- **Tags:** NotReplicated
- **Deprecated:** This property is not longer replicated and has been deprecated in favor of
[`ThrottleFloat`](VehicleSeat.md) which is a float variant
and should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### VehicleSeat.ThrottleFloat

The forward-to-reverse throttle float, tied to forward and backward
movement inputs.

The forward-to-reverse throttle float, tied to forward and backward
movement inputs. Can range between `1` (forward) and `-1` (reverse). Will
refresh back to `0` (null) unless constantly set.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### VehicleSeat.Torque

How fast the vehicle will be able to attain
[`MaxSpeed`](VehicleSeat.md).

How fast the vehicle will be able to attain
[`MaxSpeed`](VehicleSeat.md). The greater the number, the faster
it will reach the maximum speed.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### VehicleSeat.TurnSpeed

The speed at which the vehicle will turn. Higher numbers can cause
problems and are not necessarily better.

The speed at which the vehicle will turn. Higher numbers can cause
problems and are not necessarily better.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

## Methods

### VehicleSeat:Sit

Forces the character with the specified [`Class.Humanoid`](Humanoid.md) to sit in the
`VehicleSeat`.

Forces the character with the specified [`Class.Humanoid`](Humanoid.md) to sit in the
`VehicleSeat`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic, AvatarBehavior

**Parameters**

- `humanoid` (`Instance`) — The [`Class.Humanoid`](Humanoid.md) being forced to sit in the `VehicleSeat`.

**Returns**

- `()`
