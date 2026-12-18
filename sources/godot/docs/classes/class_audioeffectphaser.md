---
title: "AudioEffectPhaser"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectphaser.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectphaser.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectphaser.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b1b1cc179b40c250a6769e0c0c1aa54b908e5fb3d3fcb828e839fafef528b940
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectPhaser

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a phaser audio effect to an audio bus.

Creates several notch and peak filters that sweep across the spectrum.

## Description

A "phaser" effect creates a copy of the original audio that phase-rotates differently across the entire frequency spectrum, with the use of a series of all-pass filter stages (6 in this effect). This copy modulates with a low-frequency oscillator and combines with the original audio, resulting in peaks and troughs that sweep across the spectrum.

This effect can be used to create a "glassy" or "bubbly" sound.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [depth](class_audioeffectphaser.md) | `1.0` |
| --- | --- | --- |
| [float](class_float.md) | [feedback](class_audioeffectphaser.md) | `0.7` |
| [float](class_float.md) | [range_max_hz](class_audioeffectphaser.md) | `1600.0` |
| [float](class_float.md) | [range_min_hz](class_audioeffectphaser.md) | `440.0` |
| [float](class_float.md) | [rate_hz](class_audioeffectphaser.md) | `0.5` |

----

## Property Descriptions

[float](class_float.md) **depth** = `1.0` [🔗](class_audioeffectphaser.md)

- |void| **set_depth**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth**()

Intensity of the effect. Value can range from 0.1 to 4.0.

----

[float](class_float.md) **feedback** = `0.7` [🔗](class_audioeffectphaser.md)

- |void| **set_feedback**(value\: [float](class_float.md))
- [float](class_float.md) **get_feedback**()

The volume ratio of the filtered audio that is fed back to the all-pass filters. The higher the value, the sharper and louder the peak filters created by the effect. Value can range from 0.1 to 0.9.

----

[float](class_float.md) **range_max_hz** = `1600.0` [🔗](class_audioeffectphaser.md)

- |void| **set_range_max_hz**(value\: [float](class_float.md))
- [float](class_float.md) **get_range_max_hz**()

Determines the maximum frequency affected by the low-frequency oscillator modulations, in Hz. Value can range from 10 to 10000.

----

[float](class_float.md) **range_min_hz** = `440.0` [🔗](class_audioeffectphaser.md)

- |void| **set_range_min_hz**(value\: [float](class_float.md))
- [float](class_float.md) **get_range_min_hz**()

Determines the minimum frequency affected by the low-frequency oscillator modulations, in Hz. Value can range from 10 to 10000.

----

[float](class_float.md) **rate_hz** = `0.5` [🔗](class_audioeffectphaser.md)

- |void| **set_rate_hz**(value\: [float](class_float.md))
- [float](class_float.md) **get_rate_hz**()

Adjusts the rate in Hz at which the effect sweeps up and down across the frequency range. Value can range from 0.01 to 20.
