---
title: "AudioEffectRecord"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectrecord.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectrecord.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectrecord.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fa878dc204d1e3466329e3370dd7bff67facb80449378a35b9885fc31e1584b2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectRecord

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Audio effect used for recording the sound from an audio bus.

## Description

Allows the user to record the sound from an audio bus into an [AudioStreamWAV](class_audiostreamwav.md). When used on the Master audio bus, this includes all audio output by Godot.

Unlike [AudioEffectCapture](class_audioeffectcapture.md), this effect encodes the recording with the given format (8-bit, 16-bit, or compressed) instead of giving access to the raw audio samples.

Can be used (with an [AudioStreamMicrophone](class_audiostreammicrophone.md)) to record from a microphone.

**Note:** [ProjectSettings.audio/driver/enable_input](class_projectsettings.md) must be `true` for audio input to work. See also that setting's description for caveats related to permissions and operating system privacy settings.

## Tutorials

- [Recording with microphone](../tutorials/audio/recording_with_microphone.md)

- [Audio Microphone Record Demo](https://store.godotengine.org/asset/godot-foundation/audio-mic-record-demo/)

## Properties

| [Format](class_audiostreamwav.md) | [format](class_audioeffectrecord.md) | `1` |
| --- | --- | --- |

## Methods

| [AudioStreamWAV](class_audiostreamwav.md) | [get_recording](class_audioeffectrecord.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_recording_active](class_audioeffectrecord.md)() \|const\| |
| \|void\| | [set_recording_active](class_audioeffectrecord.md)(record\: [bool](class_bool.md)) |

----

## Property Descriptions

[Format](class_audiostreamwav.md) **format** = `1` [🔗](class_audioeffectrecord.md)

- |void| **set_format**(value\: [Format](class_audiostreamwav.md))
- [Format](class_audiostreamwav.md) **get_format**()

Specifies the format in which the sample will be recorded.

----

## Method Descriptions

[AudioStreamWAV](class_audiostreamwav.md) **get_recording**() |const| [🔗](class_audioeffectrecord.md)

Returns the recorded sample.

----

[bool](class_bool.md) **is_recording_active**() |const| [🔗](class_audioeffectrecord.md)

Returns whether the recording is active or not.

----

|void| **set_recording_active**(record\: [bool](class_bool.md)) [🔗](class_audioeffectrecord.md)

If `true`, the sound will be recorded. Note that restarting the recording will remove the previously recorded sample.
