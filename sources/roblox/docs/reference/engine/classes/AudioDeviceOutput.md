---
title: "AudioDeviceOutput"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioDeviceOutput.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioDeviceOutput.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioDeviceOutput
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a00f9ae6b750602911dc99a8aa4220a125166fe2d57c053a98481c9b42b7b80e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioDeviceOutput

Accepts audio streams to be rendered out to physical hardware devices such as
speakers or headphones.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---device-output

## Description

[`Class.AudioDeviceOutput`](AudioDeviceOutput.md) accepts audio streams to be rendered out to physical
hardware devices such as speakers or headphones. It provides a single
**Input** pin that can be targeted by [`Wires`](Wire.md). Any audio streams
wired to an [`Class.AudioDeviceOutput`](AudioDeviceOutput.md) are heard.

## Properties

### AudioDeviceOutput.Player

A [`Class.Player`](Player.md) who is intended to hear the connected audio streams.

An optional [`Class.Player`](Player.md) who is intended to hear the connected audio
streams. If left unspecified, the streams wired to this
[`Class.AudioDeviceOutput`](AudioDeviceOutput.md) are heard by everyone.

- **Type:** `Player`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioDeviceOutput:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioDeviceOutput`](AudioDeviceOutput.md) has one "Input" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioDeviceOutput:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioDeviceOutput`](AudioDeviceOutput.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioDeviceOutput:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioDeviceOutput`](AudioDeviceOutput.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioDeviceOutput.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioDeviceOutput`](AudioDeviceOutput.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioDeviceOutput`](AudioDeviceOutput.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioDeviceOutput`](AudioDeviceOutput.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioDeviceOutput`](AudioDeviceOutput.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
