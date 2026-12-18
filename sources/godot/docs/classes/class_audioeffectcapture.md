---
title: "AudioEffectCapture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectcapture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectcapture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectcapture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2fbfca25a05a83088a8838278a443ce7e0d25cdcf3c0cce46a26ec69758f2437
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectCapture

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exposes audio samples from an audio bus in real-time, such that it can be accessed as data.

## Description

Copies all audio frames, also known as "samples" or "audio samples", from the attached audio bus into its internal ring buffer. This effect does not alter the audio. Can be used for storing real-time audio data for playback, and for creating real-time audio visualizations, like an oscilloscope.

Application code should consume these audio frames from this ring buffer using [get_buffer()](class_audioeffectcapture.md) and process it as needed, for example to capture data from an [AudioStreamMicrophone](class_audiostreammicrophone.md), implement application-defined effects, or to transmit audio over the network. When capturing audio data from a microphone, the format of the samples will be stereo 32-bit floating-point PCM.

Unlike [AudioEffectRecord](class_audioeffectrecord.md), this effect only returns the raw audio samples instead of encoding them into an [AudioStream](class_audiostream.md).

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

## Properties

| [float](class_float.md) | [buffer_length](class_audioeffectcapture.md) | `0.1` |
| --- | --- | --- |

## Methods

| [bool](class_bool.md) | [can_get_buffer](class_audioeffectcapture.md)(frames\: [int](class_int.md)) \|const\| |
| --- | --- |
| \|void\| | [clear_buffer](class_audioeffectcapture.md)() |
| [PackedVector2Array](class_packedvector2array.md) | [get_buffer](class_audioeffectcapture.md)(frames\: [int](class_int.md)) |
| [int](class_int.md) | [get_buffer_length_frames](class_audioeffectcapture.md)() \|const\| |
| [int](class_int.md) | [get_discarded_frames](class_audioeffectcapture.md)() \|const\| |
| [int](class_int.md) | [get_frames_available](class_audioeffectcapture.md)() \|const\| |
| [int](class_int.md) | [get_pushed_frames](class_audioeffectcapture.md)() \|const\| |

----

## Property Descriptions

[float](class_float.md) **buffer_length** = `0.1` [🔗](class_audioeffectcapture.md)

- |void| **set_buffer_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_buffer_length**()

Length of the internal ring buffer, in seconds. Higher values keep data around for longer, but require more memory. Value can range from 0.01 to 10.

**Note:** Setting the buffer length will have no effect if already initialized.

----

## Method Descriptions

[bool](class_bool.md) **can_get_buffer**(frames\: [int](class_int.md)) |const| [🔗](class_audioeffectcapture.md)

Returns `true` if at least `frames` samples are available to read in the internal ring buffer.

----

|void| **clear_buffer**() [🔗](class_audioeffectcapture.md)

Clears the internal ring buffer.

**Note:** Calling this during a capture can cause the loss of samples which causes popping in the playback.

----

[PackedVector2Array](class_packedvector2array.md) **get_buffer**(frames\: [int](class_int.md)) [🔗](class_audioeffectcapture.md)

Gets the next `frames` samples from the internal ring buffer.

Returns a [PackedVector2Array](class_packedvector2array.md) containing exactly `frames` samples if available, or an empty [PackedVector2Array](class_packedvector2array.md) if insufficient data was available.

The samples are signed floating-point PCM between `-1` and `1`. You will have to scale them if you want to use them as 8 or 16-bit integer samples. (`v = 0x7fff * samples[0].x`)

----

[int](class_int.md) **get_buffer_length_frames**() |const| [🔗](class_audioeffectcapture.md)

Returns the total size of the internal ring buffer in number of samples.

----

[int](class_int.md) **get_discarded_frames**() |const| [🔗](class_audioeffectcapture.md)

Returns the number of samples discarded from the audio bus due to full buffer.

----

[int](class_int.md) **get_frames_available**() |const| [🔗](class_audioeffectcapture.md)

Returns the number of samples available to read using [get_buffer()](class_audioeffectcapture.md).

----

[int](class_int.md) **get_pushed_frames**() |const| [🔗](class_audioeffectcapture.md)

Returns the number of samples inserted from the audio bus.
