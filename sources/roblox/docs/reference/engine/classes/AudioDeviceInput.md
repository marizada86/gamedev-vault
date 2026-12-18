---
title: "AudioDeviceInput"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioDeviceInput.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioDeviceInput.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioDeviceInput
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 45a5f8894c686d40d274593a254b12a7c80c672e51fa37b4c4232f9e939ab33e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioDeviceInput

Produces audio streams from physical devices, such as microphones.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.AudioDeviceInput`](AudioDeviceInput.md) produces audio streams from physical devices, such as
microphones. It provides a single **Output** pin which can be connected to
other pins via [`Wires`](Wire.md). [`Class.AudioDeviceInput`](AudioDeviceInput.md) has properties for
selecting which [`Class.Player`](Player.md) is producing the stream, and controlling
whether or not they are muted.

## Properties

### AudioDeviceInput.AccessType

Determines whether the list of user IDs provided to
[`SetUserIdAccessList`](AudioDeviceInput.md) is
treated as an allow-list or deny-list.

Determines whether the list of user IDs provided to
[`SetUserIdAccessList`](AudioDeviceInput.md) is
treated as an allow-list or deny-list.

If [`AccessType`](AudioDeviceInput.md) is
[`Enum.AccessModifierType.Allow`](../enums/AccessModifierType.md), then **only** the supplied user IDs are
**permitted** to hear this [`Class.AudioDeviceInput`](AudioDeviceInput.md). If
[`AccessType`](AudioDeviceInput.md) is
[`Enum.AccessModifierType.Deny`](../enums/AccessModifierType.md), then **only** the supplied user IDs are
**blocked** from hearing this [`Class.AudioDeviceInput`](AudioDeviceInput.md).

Since player voices are networked, this property should only be assigned
from the server in order to replicate properly.

- **Type:** `AccessModifierType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Permissions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Input

### AudioDeviceInput.Active

Controls whether the physical device is actively recording.

Controls whether the physical device is actively recording. This property
is only set by Roblox core scripts, but it may be read by user scripts.
Generally, an [`Class.AudioDeviceInput`](AudioDeviceInput.md) may only be producing sound if
[`Active`](AudioDeviceInput.md) is true **and**
[`Muted`](AudioDeviceInput.md) is false.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Recording
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Input

### AudioDeviceInput.IsReady

Denotes whether this [`Class.AudioDeviceInput`](AudioDeviceInput.md) is ready to produce sound.

Denotes whether this [`Class.AudioDeviceInput`](AudioDeviceInput.md) is ready to produce sound,
meaning all network connections have been established.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Recording
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio, Input

### AudioDeviceInput.Muted

Controls whether this [`Class.AudioDeviceInput`](AudioDeviceInput.md) is muted.

Controls whether this [`Class.AudioDeviceInput`](AudioDeviceInput.md) is muted. Unlike
[`Active`](AudioDeviceInput.md), this property is publicly
scriptable.

Generally, an [`Class.AudioDeviceInput`](AudioDeviceInput.md) may only be heard if
[`Active`](AudioDeviceInput.md) is true **and**
[`Muted`](AudioDeviceInput.md) is false.

- **Type:** `boolean`
- **Code samples:** audio-wiring---push-to-talk
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Recording
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Input

### AudioDeviceInput.Player

Determines whose device is producing sound.

Determines whose device is producing sound. In order to replicate
properly, this should only be assigned from the server. Assigning this
property locally generally does not work, unless
[`Player`](AudioDeviceInput.md) is [`Class.Players.LocalPlayer`](Players.md).

- **Type:** `Player`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Recording
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Input, Players

### AudioDeviceInput.Volume

Volume level which is multiplied onto the output audio stream.

Volume level which is multiplied onto the output audio stream. Ranges from
0 to 3.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, Input

## Methods

### AudioDeviceInput:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioDeviceInput`](AudioDeviceInput.md) has one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, Input

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioDeviceInput:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioDeviceInput`](AudioDeviceInput.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, Input

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioDeviceInput:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioDeviceInput`](AudioDeviceInput.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, Input

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioDeviceInput:GetUserIdAccessList

Returns a list of user IDs that are either permitted to hear or blocked
from hearing this [`Class.AudioDeviceInput`](AudioDeviceInput.md).

Returns a list of user IDs that are either permitted to hear or blocked
from hearing this [`Class.AudioDeviceInput`](AudioDeviceInput.md), depending on the
[`AccessType`](AudioDeviceInput.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, Input

**Returns**

- `List<number>` — An array of user IDs that are either in the allow-list or the deny-list.

### AudioDeviceInput:SetUserIdAccessList

Sets a list of user IDs that are either permitted to hear or blocked from
hearing this [`Class.AudioDeviceInput`](AudioDeviceInput.md).

Sets a list of user IDs that are either permitted to hear or blocked from
hearing this [`Class.AudioDeviceInput`](AudioDeviceInput.md), depending on the
[`AccessType`](AudioDeviceInput.md).

Note that this method replicates from server to client; in general, it
should only be called from the server in order to replicate properly.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, Input

**Parameters**

- `userIds` (`List<number>`) — An array of user IDs to apply to this [`Class.AudioDeviceInput`](AudioDeviceInput.md).

**Returns**

- `()` — void

## Events

### AudioDeviceInput.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioDeviceInput`](AudioDeviceInput.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioDeviceInput`](AudioDeviceInput.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio, Input

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioDeviceInput`](AudioDeviceInput.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioDeviceInput`](AudioDeviceInput.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
