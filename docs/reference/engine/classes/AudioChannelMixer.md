---
title: "AudioChannelMixer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioChannelMixer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioChannelMixer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioChannelMixer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0237cf91a237887af67cfa6c9f3039d39eb85164f58190c6e1a54f42945a2db4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioChannelMixer

Combines multiple audio streams into a single, multichannel audio stream.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---splitting-mixing

## Description

[`Class.AudioChannelMixer`](AudioChannelMixer.md) mixes multiple audio streams into a single,
multichannel stream. It provides one combined **Input** pin, one **Output**
pin, as well as the following secondary input pins, all of which can be
connected to/from by [`Wires`](Wire.md): **Left**, **Right**, **Center**,
**SurroundLeft**, **SurroundRight**, **Sub**, **BackLeft**, **BackRight**,
**TopLeft**, **TopRight**, **TopBackLeft**, and **TopBackRight**.

*[image not included: Diagram showing position of all potential channels.]*

## Properties

### AudioChannelMixer.Layout

Controls the output channel layout to be mixed to.

Controls the output channel layout to be mixed to. The **Input** pin of
[`Class.AudioChannelMixer`](AudioChannelMixer.md) is always forwarded "as-is" to **Output**, but
depending on the value of `Layout`:

- For [`Mono`](../enums/AudioChannelLayout.md), the **Center** pin consumes
  audio streams.
- For [`Stereo`](../enums/AudioChannelLayout.md), the **Left** and **Right**
  pins consume audio streams.
- For [`Quad`](../enums/AudioChannelLayout.md), the **Left**, **Right**,
  **BackLeft**, and **BackRight** pins consume audio streams.
- [`Surround_5`](../enums/AudioChannelLayout.md) is the same as `Quad`,
  plus **Center** consumes an audio stream.
- [`Surround_5_1`](../enums/AudioChannelLayout.md) is the same as
  `Surround_5`, plus **Sub** consumes an audio stream.
- [`Surround_7_1`](../enums/AudioChannelLayout.md) is the same as
  `Surround_5_1`, plus **SurroundLeft** and **SurroundRight** consume
  audio streams.
- For [`Surround_7_1_4`](../enums/AudioChannelLayout.md), all
  secondary input pins consume audio streams.

- **Type:** `AudioChannelLayout`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioChannelMixer:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. For [`Class.AudioChannelMixer`](AudioChannelMixer.md), this can be one "Output" pin or a
number of input pins - see [`Class.AudioChannelMixer.GetInputPins`](AudioChannelMixer.md) for a
full list.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioChannelMixer:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioChannelMixer`](AudioChannelMixer.md), these are:

- `"Input"`
- `"Left"`
- `"Right"`
- `"Center"`
- `"SurroundLeft"`
- `"SurroundRight"`
- `"BackLeft"`
- `"BackRight"`
- `"Sub"`
- `"TopLeft"`
- `"TopRight"`
- `"TopBackLeft"`
- `"TopBackRight"`

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioChannelMixer:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioChannelMixer`](AudioChannelMixer.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioChannelMixer.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioChannelMixer`](AudioChannelMixer.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioChannelMixer`](AudioChannelMixer.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioChannelMixer`](AudioChannelMixer.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioChannelMixer`](AudioChannelMixer.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
