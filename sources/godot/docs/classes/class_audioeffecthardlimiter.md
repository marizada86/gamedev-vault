---
title: "AudioEffectHardLimiter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffecthardlimiter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffecthardlimiter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffecthardlimiter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a8b8f4113aa01fca1d092fa3228c0b81fd72ac7925c3cb3a5f78db7ccdf55631
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectHardLimiter

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a limiter audio effect to an audio bus.

Prevents audio signals from exceeding a specified volume level.

## Description

A "limiter" disallows audio signals from exceeding a given volume threshold level in dB. Hard limiters predict volume peaks, and will smoothly apply gain reduction when a peak crosses the ceiling threshold level to prevent clipping. It preserves the waveform and prevents it from crossing the ceiling threshold level. Adding one in the Master bus is recommended as a safety measure to prevent sudden volume peaks from occurring, and to prevent distortion caused by clipping, when the volume exceeds 0 dB.

If clipping is desired, consider [AudioEffectDistortion.MODE_CLIP](class_audioeffectdistortion.md).

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [ceiling_db](class_audioeffecthardlimiter.md) | `-0.3` |
| --- | --- | --- |
| [float](class_float.md) | [pre_gain_db](class_audioeffecthardlimiter.md) | `0.0` |
| [float](class_float.md) | [release](class_audioeffecthardlimiter.md) | `0.1` |

----

## Property Descriptions

[float](class_float.md) **ceiling_db** = `-0.3` [🔗](class_audioeffecthardlimiter.md)

- |void| **set_ceiling_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_ceiling_db**()

The waveform's maximum allowed value, in dB. This value can range from -24 to 0.

The default value of -0.3 prevents potential inter-sample peaks (ISP) from crossing over 0 dB, which can cause slight distortion on some older hardware.

----

[float](class_float.md) **pre_gain_db** = `0.0` [🔗](class_audioeffecthardlimiter.md)

- |void| **set_pre_gain_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_pre_gain_db**()

Gain before limiting, in dB. Value can range from -24 to 24.

----

[float](class_float.md) **release** = `0.1` [🔗](class_audioeffecthardlimiter.md)

- |void| **set_release**(value\: [float](class_float.md))
- [float](class_float.md) **get_release**()

Time it takes in seconds for the gain reduction to fully release. Value can range from 0.01 to 3.
