---
title: "AudioEffectSpectrumAnalyzerInstance"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectspectrumanalyzerinstance.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectspectrumanalyzerinstance.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectspectrumanalyzerinstance.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2642ddf2d93db72ed49b0e67bc4ff6158ce0b036ccd42334d20dd19b6331517f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectSpectrumAnalyzerInstance

**Inherits:** [AudioEffectInstance](class_audioeffectinstance.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Queryable instance of an [AudioEffectSpectrumAnalyzer](class_audioeffectspectrumanalyzer.md).

## Description

The runtime part of an [AudioEffectSpectrumAnalyzer](class_audioeffectspectrumanalyzer.md), which can be used to query the magnitude of a frequency range on its host bus.

An instance of this class can be obtained with [AudioServer.get_bus_effect_instance()](class_audioserver.md).

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

- [Audio Spectrum Visualizer Demo](https://store.godotengine.org/asset/godot-foundation/audio-spectrum-demo/)

## Methods

| [Vector2](class_vector2.md) | [get_magnitude_for_frequency_range](class_audioeffectspectrumanalyzerinstance.md)(from_hz\: [float](class_float.md), to_hz\: [float](class_float.md), mode\: [MagnitudeMode](class_audioeffectspectrumanalyzerinstance.md) = 1) \|const\| |
| --- | --- |

----

## Enumerations

enum **MagnitudeMode**: [🔗](class_audioeffectspectrumanalyzerinstance.md)

[MagnitudeMode](class_audioeffectspectrumanalyzerinstance.md) **MAGNITUDE_AVERAGE** = `0`

Use the average value across the frequency range as magnitude.

[MagnitudeMode](class_audioeffectspectrumanalyzerinstance.md) **MAGNITUDE_MAX** = `1`

Use the maximum value of the frequency range as magnitude.

----

## Method Descriptions

[Vector2](class_vector2.md) **get_magnitude_for_frequency_range**(from_hz\: [float](class_float.md), to_hz\: [float](class_float.md), mode\: [MagnitudeMode](class_audioeffectspectrumanalyzerinstance.md) = 1) |const| [🔗](class_audioeffectspectrumanalyzerinstance.md)

Returns the magnitude of the frequencies from `from_hz` to `to_hz` in linear energy as a Vector2. The `x` component of the return value represents the left stereo channel, and `y` represents the right channel.

`mode` determines how the frequency range will be processed.
