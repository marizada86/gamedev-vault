---
title: "Seat"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Seat.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Seat.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Seat
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8b82774a080a401b424f3e0ec235a5f978f248d6d67f630453640051ee54b2f3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Seat

A type of [`Class.BasePart`](BasePart.md) that characters can 'sit' in. When a character
touches an enabled Seat object, it will be attached to the part by a
[`Class.Weld`](Weld.md) and the default character scripts will play a sitting animation.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Part
- **Code samples:** Seat-Occupant

## Description

A type of [`Class.BasePart`](BasePart.md) that a player character can 'sit' in. When a
character touches an enabled Seat object, it will be attached to the part by a
[`Class.Weld`](Weld.md) and the default character scripts will play a sitting animation.

#### How do Seats work?

When a model containing a [`Class.Humanoid`](Humanoid.md) and a [`Class.BasePart`](BasePart.md) called
'HumanoidRootPart' (generally a player character) touches a seat, a
[`Class.Weld`](Weld.md) is created between the seat and the part. The
[`C0`](JointInstance.md) and [`C1`](JointInstance.md) properties are
configured so that the character is welded 2 studs above the seat. This weld
is named 'SeatWeld' and parented to the seat.

When sitting the [`Class.Seat.Occupant`](Seat.md) property is set to the [`Class.Humanoid`](Humanoid.md)
that is 'sitting' in the seat. Furthermore the [`Class.Humanoid.SeatPart`](Humanoid.md)
property of the humanoid is set to the seat.

A character can also be forced to sit in a seat using the [`Class.Seat:Sit()`](Seat.md)
function.

There are two ways for a character to get out of a seat. When a player jumps,
they are removed from the seat. However this can also be done manually by
destroying the seat weld, for example:

    seat:FindFirstChild("SeatWeld"):Destroy()

Note seats have a cooldown (currently 3 seconds) that is on a per-character
per-seat basis. This means once a character has gotten out of a seat they
cannot sit back on the same seat for 3 seconds. This cooldown behavior may
change and should not be relied upon by developers.

#### What can Seats be used for?

Seats have a diverse range of uses, ranging from the obvious to the more
unconventional.

- Creating chairs or benches without the need for any programming
- Allowing characters to 'sit' in moving objects such as vehicles without
  getting flung around
- Creating interfaces that are controlled by the character in the seat using
  the [`Class.Seat.Occupant`](Seat.md) property

## Properties

### Seat.Disabled

Whether or not the seat is usable. If set to true, the seat will act as a
normal part.

Whether or not the seat is usable. If set to true, the seat will act as a
normal part.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

### Seat.Occupant

The humanoid that is sitting in the seat.

The humanoid that is sitting in the seat

- **Type:** `Humanoid`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic, AvatarBehavior
- **simulationAccess:** true

## Methods

### Seat:Sit

Forces the character with the specified [`Class.Humanoid`](Humanoid.md) to sit in the
Seat.

Forces the character with the specified [`Class.Humanoid`](Humanoid.md) to sit in the
Seat.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic, AvatarBehavior

**Parameters**

- `humanoid` (`Instance`) — The [`Class.Humanoid`](Humanoid.md) being forced to sit in the `Seat`.

**Returns**

- `()`
