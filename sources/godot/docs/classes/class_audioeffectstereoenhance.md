---
title: "AudioEffectStereoEnhance"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectstereoenhance.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectstereoenhance.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectstereoenhance.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 17ada97c8ac88833dcb7940870858de363b414cb37a3ea83b08b624b03c5c0b3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectStereoEnhance

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a stereo manipulation audio effect to an audio bus.

Controls gain of the side channels, and widens the stereo image.

## Description

Adjusts gain of the left and right channels, and makes mono sounds stereo through phase shifting.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [pan_pullout](class_audioeffectstereoenhance.md) | `1.0` |
| --- | --- | --- |
| [float](class_float.md) | [surround](class_audioeffectstereoenhance.md) | `0.0` |
| [float](class_float.md) | [time_pullout_ms](class_audioeffectstereoenhance.md) | `0.0` |

----

## Property Descriptions

[float](class_float.md) **pan_pullout** = `1.0` [🔗](class_audioeffectstereoenhance.md)

- |void| **set_pan_pullout**(value\: [float](class_float.md))
- [float](class_float.md) **get_pan_pullout**()

Gain of the side channels, if they exist. A value of 0 will downmix stereo to mono. Value can range from 0 to 4.

----

[float](class_float.md) **surround** = `0.0` [🔗](class_audioeffectstereoenhance.md)

- |void| **set_surround**(value\: [float](class_float.md))
- [float](class_float.md) **get_surround**()

Widens the stereo image through phase shifting in conjunction with [time_pullout_ms](class_audioeffectstereoenhance.md). Just pans sound to the left channel if [time_pullout_ms](class_audioeffectstereoenhance.md) is 0. Value can range from 0 to 1.

----

[float](class_float.md) **time_pullout_ms** = `0.0` [🔗](class_audioeffectstereoenhance.md)

- |void| **set_time_pullout**(value\: [float](class_float.md))
- [float](class_float.md) **get_time_pullout**()

Widens the stereo image through phase shifting in conjunction with [surround](class_audioeffectstereoenhance.md). Just delays the right channel if [surround](class_audioeffectstereoenhance.md) is 0. Value is in milliseconds, and can range from 0 to 50.
