---
title: "AudioEffectFilter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectfilter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectfilter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectfilter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ebb8eb2d522778d186a4e05177b9faea52317f56e0b15ac556a2a646f5b418ab
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectFilter

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AudioEffectBandLimitFilter](class_audioeffectbandlimitfilter.md), [AudioEffectBandPassFilter](class_audioeffectbandpassfilter.md), [AudioEffectHighPassFilter](class_audioeffecthighpassfilter.md), [AudioEffectHighShelfFilter](class_audioeffecthighshelffilter.md), [AudioEffectLowPassFilter](class_audioeffectlowpassfilter.md), [AudioEffectLowShelfFilter](class_audioeffectlowshelffilter.md), [AudioEffectNotchFilter](class_audioeffectnotchfilter.md)

Base class for filters. Use effects that inherit this class instead of using it directly.

## Description

A "filter" controls the gain of frequencies, using [cutoff_hz](class_audioeffectfilter.md) as a frequency threshold. Filters can help to give room for each sound, and create interesting effects.

There are different types of filter that inherit this class:

Shelf filters: [AudioEffectLowShelfFilter](class_audioeffectlowshelffilter.md) and [AudioEffectHighShelfFilter](class_audioeffecthighshelffilter.md)

Band-pass and notch filters: [AudioEffectBandPassFilter](class_audioeffectbandpassfilter.md), [AudioEffectBandLimitFilter](class_audioeffectbandlimitfilter.md), and [AudioEffectNotchFilter](class_audioeffectnotchfilter.md)

Low/high-pass filters: [AudioEffectLowPassFilter](class_audioeffectlowpassfilter.md) and [AudioEffectHighPassFilter](class_audioeffecthighpassfilter.md)

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [cutoff_hz](class_audioeffectfilter.md) | `2000.0` |
| --- | --- | --- |
| [FilterDB](class_audioeffectfilter.md) | [db](class_audioeffectfilter.md) | `0` |
| [float](class_float.md) | [gain](class_audioeffectfilter.md) | `1.0` |
| [float](class_float.md) | [resonance](class_audioeffectfilter.md) | `0.5` |

----

## Enumerations

enum **FilterDB**: [🔗](class_audioeffectfilter.md)

[FilterDB](class_audioeffectfilter.md) **FILTER_6DB** = `0`

Cutting off at 6 dB per octave. One octave is twice the frequency above [cutoff_hz](class_audioeffectfilter.md), or half the frequency below [cutoff_hz](class_audioeffectfilter.md).

[FilterDB](class_audioeffectfilter.md) **FILTER_12DB** = `1`

Cutting off at 12 dB per octave. One octave is twice the frequency above [cutoff_hz](class_audioeffectfilter.md), or half the frequency below [cutoff_hz](class_audioeffectfilter.md).

[FilterDB](class_audioeffectfilter.md) **FILTER_18DB** = `2`

Cutting off at 18 dB per octave. One octave is twice the frequency above [cutoff_hz](class_audioeffectfilter.md), or half the frequency below [cutoff_hz](class_audioeffectfilter.md).

[FilterDB](class_audioeffectfilter.md) **FILTER_24DB** = `3`

Cutting off at 24 dB per octave. One octave is twice the frequency above [cutoff_hz](class_audioeffectfilter.md), or half the frequency below [cutoff_hz](class_audioeffectfilter.md).

----

## Property Descriptions

[float](class_float.md) **cutoff_hz** = `2000.0` [🔗](class_audioeffectfilter.md)

- |void| **set_cutoff**(value\: [float](class_float.md))
- [float](class_float.md) **get_cutoff**()

Frequency threshold for the filter, in Hz. Value can range from 1 to 20500.

----

[FilterDB](class_audioeffectfilter.md) **db** = `0` [🔗](class_audioeffectfilter.md)

- |void| **set_db**(value\: [FilterDB](class_audioeffectfilter.md))
- [FilterDB](class_audioeffectfilter.md) **get_db**()

Steepness of the cutoff curve in dB per octave (twice the frequency above [cutoff_hz](class_audioeffectfilter.md), or half the frequency below [cutoff_hz](class_audioeffectfilter.md)), also known as the "order" of the filter. Higher orders have a more aggressive cutoff.

----

[float](class_float.md) **gain** = `1.0` [🔗](class_audioeffectfilter.md)

- |void| **set_gain**(value\: [float](class_float.md))
- [float](class_float.md) **get_gain**()

Gain of the frequencies affected by the filter. This property is only available for [AudioEffectLowShelfFilter](class_audioeffectlowshelffilter.md) and [AudioEffectHighShelfFilter](class_audioeffecthighshelffilter.md). Value can range from 0 to 4.

----

[float](class_float.md) **resonance** = `0.5` [🔗](class_audioeffectfilter.md)

- |void| **set_resonance**(value\: [float](class_float.md))
- [float](class_float.md) **get_resonance**()

Gain at or directly next to the [cutoff_hz](class_audioeffectfilter.md) frequency threshold. Value can range from 0 to 1.

Its exact behavior depends on the selected filter type:

- For shelf filters, it accentuates or masks the order by increasing frequencies right next to the [cutoff_hz](class_audioeffectfilter.md) frequency and decreasing frequencies on the opposite side.

- For the band-pass and notch filters, it widens or narrows the filter at the [cutoff_hz](class_audioeffectfilter.md) frequency threshold.

- For low/high-pass filters, it increases or decreases frequencies at the [cutoff_hz](class_audioeffectfilter.md) frequency threshold.
