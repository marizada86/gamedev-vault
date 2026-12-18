---
title: "AudioFlanger"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioFlanger.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioFlanger.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioFlanger
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4feafdcace7f96023e0f9a105918de96bc4291a6691e08a0ea397d6e0c766c89
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioFlanger

Imparts a whooshing or sweeping sound on audio streams.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.AudioFlanger`](AudioFlanger.md) imparts a whooshing or sweeping sound on audio streams by
overlaying a delayed copy of the input stream and modulating the pitch of the
copy. It provides one **Input** pin and one **Output** pin which can be
connected to/from by [`Wires`](Wire.md).

## Properties

### AudioFlanger.Bypass

Whether audio streams are passed-through unaffected by this effect.

If `true`, audio streams are passed-through unaffected by this effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioFlanger.Depth

Controls how strong the pitch modulation of the flanger is.

Controls how strong the pitch modulation of the flanger is. Ranges from
0.01 to 1 which determines the maximum delay time of the modulated signal.
A value of 1 corresponds to 10 milliseconds of maximum delay; beyond this,
the modulated signal would begin to sound more like an echo than a flange.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioFlanger.Mix

Controls the balance of plain input stream to modified output stream.

Controls the balance of plain input stream to modified output stream.
Ranges from 0 to 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioFlanger.Rate

Controls the rate of pitch modulations.

Frequency controlling the rate of pitch modulations, in hertz. Ranges from
0 to 20.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioFlanger:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioFlanger`](AudioFlanger.md) has one "Input" pin and one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioFlanger:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioFlanger`](AudioFlanger.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioFlanger:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioFlanger`](AudioFlanger.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioFlanger.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioFlanger`](AudioFlanger.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioFlanger`](AudioFlanger.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioFlanger`](AudioFlanger.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioFlanger`](AudioFlanger.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
