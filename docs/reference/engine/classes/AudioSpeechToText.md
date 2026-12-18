---
title: "AudioSpeechToText"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioSpeechToText.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioSpeechToText.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioSpeechToText
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b05c6656b77cb3b50a77e1f45058ad988b00dadbecc0ed570d8aa1de20f5280f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioSpeechToText

Converts spoken audio into text.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---speech-to-text

## Description

[`Class.AudioSpeechToText`](AudioSpeechToText.md) is used to convert speech audio into text. This
class provides a single **Input** pin that can be connected to other pins via
[`Wires`](Wire.md).

Roblox uses the following formula to throttle requests for this API based on
the number of players in your experience:
`max requests per minute per experience = 1 + (5 * number_of_concurrent_users)`.
You can purchase additional usage using
[Extended Services](../../../cloud-services/extended-services.md).

For more information, see
[Speech-to-text](../../../audio/objects.md#speech-to-text).

## Properties

### AudioSpeechToText.Enabled

Whether the [`Class.AudioSpeechToText`](AudioSpeechToText.md) object is enabled for processing
input audio into text.

Whether the [`Class.AudioSpeechToText`](AudioSpeechToText.md) object is enabled for processing
input audio into text.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioSpeechToText.Text

The text resulting from the conversion of speech audio.

The text resulting from the conversion of speech audio.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioSpeechToText.VoiceDetected

Whether the [`Class.AudioSpeechToText`](AudioSpeechToText.md) object is detecting speech in the
incoming audio signal.

Whether the [`Class.AudioSpeechToText`](AudioSpeechToText.md) object is detecting speech in the
incoming audio signal. [`Class.AudioSpeechToText`](AudioSpeechToText.md) records the speech audio
until it ceases or until a maximum amount of 10 seconds has been recorded.
Then it converts the recorded audio into text.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioSpeechToText:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioSpeechToText`](AudioSpeechToText.md) has one "Input" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioSpeechToText:GetInputPins

Gets the list of pins that a [`Class.Wire`](Wire.md) can use in
[`Class.Wire.TargetName`](Wire.md) to connect to this instance via its
[`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that a [`Class.Wire`](Wire.md) can use in
[`Class.Wire.TargetName`](Wire.md) to connect to this instance via its
[`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioSpeechToText`](AudioSpeechToText.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioSpeechToText:GetOutputPins

Gets the list of pins that a [`Class.Wire`](Wire.md) can use in
[`Class.Wire.SourceName`](Wire.md) to connect to this instance via its
[`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that a [`Class.Wire`](Wire.md) can use in
[`Class.Wire.SourceName`](Wire.md) to connect to this instance via its
[`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioSpeechToText`](AudioSpeechToText.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioSpeechToText.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioSpeechToText`](AudioSpeechToText.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioSpeechToText`](AudioSpeechToText.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioSpeechToText`](AudioSpeechToText.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioSpeechToText`](AudioSpeechToText.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
