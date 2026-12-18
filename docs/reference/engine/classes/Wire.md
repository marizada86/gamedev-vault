---
title: "Wire"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Wire.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Wire.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Wire
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0925d97194d0f0c211e911ed32b98a15327dde12e891767ca080fac14191cbb5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Wire

Connects one or more [`Instances`](Instance.md) to form a processing graph of
their streams. At the moment, only audio streams are supported, but this may
expand in the future.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.Wire`](Wire.md) connects one or more [`Instances`](Instance.md) to form a
processing graph of their streams. Each [`Class.Wire`](Wire.md) connects a source and
target instance, and a source and target "pin" within each of those instances.
Pins are string identifiers that select which stream is to be carried by the
wire.

At the moment, only audio streams are supported, but this may expand in the
future.

The following instances may be connected by [`Wires`](Wire.md):

- [`Class.AudioAnalyzer`](AudioAnalyzer.md)
- [`Class.AudioChannelMixer`](AudioChannelMixer.md)
- [`Class.AudioChannelSplitter`](AudioChannelSplitter.md)
- [`Class.AudioChorus`](AudioChorus.md)
- [`Class.AudioCompressor`](AudioCompressor.md)
- [`Class.AudioDeviceInput`](AudioDeviceInput.md)
- [`Class.AudioDeviceOutput`](AudioDeviceOutput.md)
- [`Class.AudioDistortion`](AudioDistortion.md)
- [`Class.AudioEcho`](AudioEcho.md)
- [`Class.AudioEmitter`](AudioEmitter.md)
- [`Class.AudioEqualizer`](AudioEqualizer.md)
- [`Class.AudioFader`](AudioFader.md)
- [`Class.AudioFilter`](AudioFilter.md)
- [`Class.AudioFlanger`](AudioFlanger.md)
- [`Class.AudioGate`](AudioGate.md)
- [`Class.AudioLimiter`](AudioLimiter.md)
- [`Class.AudioListener`](AudioListener.md)
- [`Class.AudioPitchShifter`](AudioPitchShifter.md)
- [`Class.AudioPlayer`](AudioPlayer.md)
- [`Class.AudioRecorder`](AudioRecorder.md)
- [`Class.AudioReverb`](AudioReverb.md)
- [`Class.AudioSpeechToText`](AudioSpeechToText.md)
- [`Class.AudioTextToSpeech`](AudioTextToSpeech.md)
- [`Class.AudioTremolo`](AudioTremolo.md)
- [`Class.VideoPlayer`](VideoPlayer.md)
- [`Class.VideoDisplay`](VideoDisplay.md)

## Properties

### Wire.Connected

Denotes whether the [`Class.Wire`](Wire.md) is carrying a stream of data.

Denotes whether the [`Class.Wire`](Wire.md) is connected, meaning its
[`SourceInstance`](Wire.md),
[`TargetInstance`](Wire.md),
[`SourceName`](Wire.md), and [`TargetName`](Wire.md)
properties are all assigned, the corresponding
[`SourceName`](Wire.md) and [`TargetName`](Wire.md)
pins exist on [`SourceInstance`](Wire.md) and
[`TargetInstance`](Wire.md) respectively, and the
connection does not result in a cyclic processing graph.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Connections
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

### Wire.SourceInstance

The [`Class.Instance`](Instance.md) producing a stream to be carried over the wire.

The [`Class.Instance`](Instance.md) producing a stream to be carried over the wire. At
the moment, only audio streams are wirable.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Connections
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Wire.SourceName

The name of the pin on [`SourceInstance`](Wire.md) that is
producing a stream.

The name of the pin on [`SourceInstance`](Wire.md) that is
producing a stream. At the moment, various audio instances only have an
**Output** pin, but this may expand in the future. The default value of
this property is **Output** so it is not yet necessary to change.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Connections
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Wire.TargetInstance

The [`Class.Instance`](Instance.md) to receive a stream from
[`SourceInstance`](Wire.md).

The [`Class.Instance`](Instance.md) intended to receive a stream from
[`SourceInstance`](Wire.md). Currently, only audio streams
are wirable.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Connections
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Wire.TargetName

The name of the pin on [`TargetInstance`](Wire.md) that is
receiving a stream.

The name of the pin on [`TargetInstance`](Wire.md) that is
receiving a stream. At the moment, audio instances typically have an
**Input** pin, but [`Class.AudioCompressor`](AudioCompressor.md) has an additional **Sidechain**
pin. This may expand in the future.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Connections
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
