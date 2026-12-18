---
title: "AudioEffectCompressor"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectcompressor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectcompressor.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectcompressor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ba27e7996c55a882be07838506d7bffb39055aa154a9539690f0edad90a3d60
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectCompressor

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a downward compressor audio effect to an audio bus.

Allows control of the dynamic range via a volume threshold and timing controls.

## Description

A "compressor" decreases the volume of sounds when it exceeds a certain volume threshold level.

A compressor can have many uses in a mix:

- To compress the whole volume in the Master bus (although an [AudioEffectHardLimiter](class_audioeffecthardlimiter.md) is probably better).

- To ensure balance of voice audio clips.

- To sidechain, using another bus as a trigger. This decreases the volume of the bus it is attached to, by using the volume from another audio bus for threshold detection. This technique is common in video game mixing to decrease the volume of music and SFX while voices are being heard. This effect is also known as "ducking".

- To accentuate transients by using a long attack, letting sounds exceed the volume threshold level for a short period before compressing them. This can be used to make SFX more punchy.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [attack_us](class_audioeffectcompressor.md) | `20.0` |
| --- | --- | --- |
| [float](class_float.md) | [gain](class_audioeffectcompressor.md) | `0.0` |
| [float](class_float.md) | [mix](class_audioeffectcompressor.md) | `1.0` |
| [float](class_float.md) | [ratio](class_audioeffectcompressor.md) | `4.0` |
| [float](class_float.md) | [release_ms](class_audioeffectcompressor.md) | `250.0` |
| [StringName](class_stringname.md) | [sidechain](class_audioeffectcompressor.md) | `&""` |
| [float](class_float.md) | [threshold](class_audioeffectcompressor.md) | `0.0` |

----

## Property Descriptions

[float](class_float.md) **attack_us** = `20.0` [🔗](class_audioeffectcompressor.md)

- |void| **set_attack_us**(value\: [float](class_float.md))
- [float](class_float.md) **get_attack_us**()

Compressor's reaction time when the audio exceeds the volume threshold level, in microseconds. Value can range from 20 to 2000.

----

[float](class_float.md) **gain** = `0.0` [🔗](class_audioeffectcompressor.md)

- |void| **set_gain**(value\: [float](class_float.md))
- [float](class_float.md) **get_gain**()

Gain of the audio signal, in dB. Value can range from -20 to 20.

----

[float](class_float.md) **mix** = `1.0` [🔗](class_audioeffectcompressor.md)

- |void| **set_mix**(value\: [float](class_float.md))
- [float](class_float.md) **get_mix**()

Balance between the original audio and the compressed audio. Value can range from 0 (totally dry) to 1 (totally wet).

----

[float](class_float.md) **ratio** = `4.0` [🔗](class_audioeffectcompressor.md)

- |void| **set_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_ratio**()

Amount of compression applied to the audio once it passes the volume threshold level. The higher the ratio, the stronger the compression applied to audio signals that pass the volume threshold level. Value can range from 1 to 48.

----

[float](class_float.md) **release_ms** = `250.0` [🔗](class_audioeffectcompressor.md)

- |void| **set_release_ms**(value\: [float](class_float.md))
- [float](class_float.md) **get_release_ms**()

Compressor's delay time to stop decreasing the volume after the it falls below the volume threshold level, in milliseconds. Value can range from 20 to 2000.

----

[StringName](class_stringname.md) **sidechain** = `&""` [🔗](class_audioeffectcompressor.md)

- |void| **set_sidechain**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_sidechain**()

Audio bus to use for the volume threshold detection.

----

[float](class_float.md) **threshold** = `0.0` [🔗](class_audioeffectcompressor.md)

- |void| **set_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_threshold**()

The volume level above which compression is applied to the audio, in dB. Value can range from -60 to 0.
