---
title: "AudioEffectLimiter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectlimiter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectlimiter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectlimiter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 70562343588d759ac756c12284371e003682970919e7f053cb6f18c7d3ac16c9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectLimiter

**Deprecated:** Use [AudioEffectHardLimiter](class_audioeffecthardlimiter.md) instead.

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a soft-clip limiter audio effect to an audio bus.

## Description

A "limiter" is an audio effect designed to stop audio signals from exceeding a specified volume threshold level, and usually works by decreasing the volume or soft-clipping the audio. Adding one in the Master bus is always recommended to prevent clipping when the volume goes above 0 dB.

Soft clipping starts to decrease the peaks a little below the volume threshold level and progressively increases its effect as the input volume increases such that the threshold level is never exceeded.

If hard clipping is desired, consider [AudioEffectDistortion.MODE_CLIP](class_audioeffectdistortion.md).

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [ceiling_db](class_audioeffectlimiter.md) | `-0.1` |
| --- | --- | --- |
| [float](class_float.md) | [soft_clip_db](class_audioeffectlimiter.md) | `2.0` |
| [float](class_float.md) | [soft_clip_ratio](class_audioeffectlimiter.md) | `10.0` |
| [float](class_float.md) | [threshold_db](class_audioeffectlimiter.md) | `0.0` |

----

## Property Descriptions

[float](class_float.md) **ceiling_db** = `-0.1` [🔗](class_audioeffectlimiter.md)

- |void| **set_ceiling_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_ceiling_db**()

The waveform's maximum allowed value, in dB. Value can range from -20 to -0.1.

----

[float](class_float.md) **soft_clip_db** = `2.0` [🔗](class_audioeffectlimiter.md)

- |void| **set_soft_clip_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_soft_clip_db**()

Modifies the volume of the limited waves, in dB. Value can range from 0 to 6.

----

[float](class_float.md) **soft_clip_ratio** = `10.0` [🔗](class_audioeffectlimiter.md)

- |void| **set_soft_clip_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_soft_clip_ratio**()

This property has no effect on the audio. Use [AudioEffectHardLimiter](class_audioeffecthardlimiter.md) instead, as this Limiter effect is deprecated.

----

[float](class_float.md) **threshold_db** = `0.0` [🔗](class_audioeffectlimiter.md)

- |void| **set_threshold_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_threshold_db**()

The volume threshold level from which the limiter begins to be active, in dB. Value can range from -30 to 0.
