---
title: "AudioChannelSplitter"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioChannelSplitter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioChannelSplitter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioChannelSplitter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 444fb1868845e93a3e06bd7536291c48171c21b52847efeb95b8b47af7835ae5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioChannelSplitter

Splits an audio stream into component channels so that each can be processed
independently.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---splitting-mixing

## Description

[`Class.AudioChannelSplitter`](AudioChannelSplitter.md) splits an audio stream into component channels so
that each can be processed independently. It provides one **Input** pin, one
combined **Output** pin, as well as the following secondary output pins, all
of which can be connected to/from by [`Wires`](Wire.md): **Left**, **Right**,
**Center**, **SurroundLeft**, **SurroundRight**, **Sub**, **BackLeft**,
**BackRight**, **TopLeft**, **TopRight**, **TopBackLeft**, and
**TopBackRight**.

*[image not included: Diagram showing position of all potential channels.]*

## Properties

### AudioChannelSplitter.Layout

Controls the input channel layout to be split from.

Controls the input channel layout to be split from. When changed, all
audio streams prior to this channel splitter's input may need to be
up-mixed (widened to at least as many channels as the input requires).

The **Output** pin produces a copy of the stream wired to **Input** but,
depending on the value of [`Class.AudioChannelSplitter.Layout`](AudioChannelSplitter.md):

- For [`Mono`](../enums/AudioChannelLayout.md), the **Center** pin produces an
  audio stream.
- For [`Stereo`](../enums/AudioChannelLayout.md), the **Left** and **Right**
  pins produce audio streams.
- For [`Quad`](../enums/AudioChannelLayout.md), the **Left**, **Right**,
  **BackLeft**, and **BackRight** pins produce audio streams.
- [`Surround_5`](../enums/AudioChannelLayout.md) is the same as `Quad`,
  plus **Center** produces an audio stream.
- [`Surround_5_1`](../enums/AudioChannelLayout.md) is the same as
  `Surround_5`, plus **Sub** produces an audio stream.
- [`Surround_7_1`](../enums/AudioChannelLayout.md) is the same as
  `Surround_5_1`, plus **SurroundLeft** and **SurroundRight** produce
  audio streams.
- For [`Surround_7_1_4`](../enums/AudioChannelLayout.md), all
  secondary output pins produce audio streams.

- **Type:** `AudioChannelLayout`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioChannelSplitter:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. For [`Class.AudioChannelSplitter`](AudioChannelSplitter.md), this can be one "Input" pin or a
number of output pins - see [`Class.AudioChannelSplitter.GetInputPins`](AudioChannelSplitter.md) for
a full list.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioChannelSplitter:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioChannelSplitter`](AudioChannelSplitter.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioChannelSplitter:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioChannelSplitter`](AudioChannelSplitter.md), these are:

- `"Output"`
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

## Events

### AudioChannelSplitter.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioChannelSplitter`](AudioChannelSplitter.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioChannelSplitter`](AudioChannelSplitter.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioChannelSplitter`](AudioChannelSplitter.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioChannelSplitter`](AudioChannelSplitter.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
