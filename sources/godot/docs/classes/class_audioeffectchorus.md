---
title: "AudioEffectChorus"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectchorus.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectchorus.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectchorus.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9cc725e0044354a54cb1927a6202204d9a98d344cb9d79e99d255cc274cf82b3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectChorus

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a chorus audio effect to an audio bus.

Gives the impression of multiple audio sources.

## Description

A "chorus" effect creates multiple copies of the original audio (called "voices") with variations in pitch, and layers on top of the original, giving the impression that the sound comes from multiple sources. This creates spectral and spatial movement.

Each voice is played a short period of time after the original audio, controlled by `delay`. An internal low-frequency oscillator (LFO) controls their pitch, and `depth` controls the LFO's maximum amount.

In the real world, this kind of effect is found in pianos, choirs, and instrument ensembles.

This effect can also be used to widen mono audio and make digital sounds have a more natural or analog quality.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [dry](class_audioeffectchorus.md) | `1.0` |
| --- | --- | --- |
| [float](class_float.md) | [voice/1/cutoff_hz](class_audioeffectchorus.md) | `8000.0` |
| [float](class_float.md) | [voice/1/delay_ms](class_audioeffectchorus.md) | `15.0` |
| [float](class_float.md) | [voice/1/depth_ms](class_audioeffectchorus.md) | `2.0` |
| [float](class_float.md) | [voice/1/level_db](class_audioeffectchorus.md) | `0.0` |
| [float](class_float.md) | [voice/1/pan](class_audioeffectchorus.md) | `-0.5` |
| [float](class_float.md) | [voice/1/rate_hz](class_audioeffectchorus.md) | `0.8` |
| [float](class_float.md) | [voice/2/cutoff_hz](class_audioeffectchorus.md) | `8000.0` |
| [float](class_float.md) | [voice/2/delay_ms](class_audioeffectchorus.md) | `20.0` |
| [float](class_float.md) | [voice/2/depth_ms](class_audioeffectchorus.md) | `3.0` |
| [float](class_float.md) | [voice/2/level_db](class_audioeffectchorus.md) | `0.0` |
| [float](class_float.md) | [voice/2/pan](class_audioeffectchorus.md) | `0.5` |
| [float](class_float.md) | [voice/2/rate_hz](class_audioeffectchorus.md) | `1.2` |
| [float](class_float.md) | [voice/3/cutoff_hz](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/3/delay_ms](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/3/depth_ms](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/3/level_db](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/3/pan](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/3/rate_hz](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/4/cutoff_hz](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/4/delay_ms](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/4/depth_ms](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/4/level_db](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/4/pan](class_audioeffectchorus.md) |  |
| [float](class_float.md) | [voice/4/rate_hz](class_audioeffectchorus.md) |  |
| [int](class_int.md) | [voice_count](class_audioeffectchorus.md) | `2` |
| [float](class_float.md) | [wet](class_audioeffectchorus.md) | `0.5` |

## Methods

| [float](class_float.md) | [get_voice_cutoff_hz](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md)) \|const\| |
| --- | --- |
| [float](class_float.md) | [get_voice_delay_ms](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_voice_depth_ms](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_voice_level_db](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_voice_pan](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_voice_rate_hz](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [set_voice_cutoff_hz](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md), cutoff_hz\: [float](class_float.md)) |
| \|void\| | [set_voice_delay_ms](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md), delay_ms\: [float](class_float.md)) |
| \|void\| | [set_voice_depth_ms](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md), depth_ms\: [float](class_float.md)) |
| \|void\| | [set_voice_level_db](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md), level_db\: [float](class_float.md)) |
| \|void\| | [set_voice_pan](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md), pan\: [float](class_float.md)) |
| \|void\| | [set_voice_rate_hz](class_audioeffectchorus.md)(voice_idx\: [int](class_int.md), rate_hz\: [float](class_float.md)) |

----

## Property Descriptions

[float](class_float.md) **dry** = `1.0` [🔗](class_audioeffectchorus.md)

- |void| **set_dry**(value\: [float](class_float.md))
- [float](class_float.md) **get_dry**()

The volume ratio of the original audio. Value can range from 0 to 1.

----

[float](class_float.md) **voice/1/cutoff_hz** = `8000.0` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_cutoff_hz**(voice_idx\: [int](class_int.md), cutoff_hz\: [float](class_float.md))
- [float](class_float.md) **get_voice_cutoff_hz**(voice_idx\: [int](class_int.md)) |const|

The frequency threshold of the voice's low-pass filter in Hz.

----

[float](class_float.md) **voice/1/delay_ms** = `15.0` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_delay_ms**(voice_idx\: [int](class_int.md), delay_ms\: [float](class_float.md))
- [float](class_float.md) **get_voice_delay_ms**(voice_idx\: [int](class_int.md)) |const|

The delay of the voice in milliseconds, compared to the original audio.

----

[float](class_float.md) **voice/1/depth_ms** = `2.0` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_depth_ms**(voice_idx\: [int](class_int.md), depth_ms\: [float](class_float.md))
- [float](class_float.md) **get_voice_depth_ms**(voice_idx\: [int](class_int.md)) |const|

The depth of the voice's low-frequency oscillator in milliseconds.

----

[float](class_float.md) **voice/1/level_db** = `0.0` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_level_db**(voice_idx\: [int](class_int.md), level_db\: [float](class_float.md))
- [float](class_float.md) **get_voice_level_db**(voice_idx\: [int](class_int.md)) |const|

The gain of the voice in dB.

----

[float](class_float.md) **voice/1/pan** = `-0.5` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_pan**(voice_idx\: [int](class_int.md), pan\: [float](class_float.md))
- [float](class_float.md) **get_voice_pan**(voice_idx\: [int](class_int.md)) |const|

The pan position of the voice.

----

[float](class_float.md) **voice/1/rate_hz** = `0.8` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_rate_hz**(voice_idx\: [int](class_int.md), rate_hz\: [float](class_float.md))
- [float](class_float.md) **get_voice_rate_hz**(voice_idx\: [int](class_int.md)) |const|

The rate of the voice's low-frequency oscillator in Hz.

----

[float](class_float.md) **voice/2/cutoff_hz** = `8000.0` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_cutoff_hz**(voice_idx\: [int](class_int.md), cutoff_hz\: [float](class_float.md))
- [float](class_float.md) **get_voice_cutoff_hz**(voice_idx\: [int](class_int.md)) |const|

The frequency threshold of the voice's low-pass filter in Hz.

----

[float](class_float.md) **voice/2/delay_ms** = `20.0` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_delay_ms**(voice_idx\: [int](class_int.md), delay_ms\: [float](class_float.md))
- [float](class_float.md) **get_voice_delay_ms**(voice_idx\: [int](class_int.md)) |const|

The delay of the voice in milliseconds, compared to the original audio.

----

[float](class_float.md) **voice/2/depth_ms** = `3.0` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_depth_ms**(voice_idx\: [int](class_int.md), depth_ms\: [float](class_float.md))
- [float](class_float.md) **get_voice_depth_ms**(voice_idx\: [int](class_int.md)) |const|

The depth of the voice's low-frequency oscillator in milliseconds.

----

[float](class_float.md) **voice/2/level_db** = `0.0` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_level_db**(voice_idx\: [int](class_int.md), level_db\: [float](class_float.md))
- [float](class_float.md) **get_voice_level_db**(voice_idx\: [int](class_int.md)) |const|

The gain of the voice in dB.

----

[float](class_float.md) **voice/2/pan** = `0.5` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_pan**(voice_idx\: [int](class_int.md), pan\: [float](class_float.md))
- [float](class_float.md) **get_voice_pan**(voice_idx\: [int](class_int.md)) |const|

The pan position of the voice.

----

[float](class_float.md) **voice/2/rate_hz** = `1.2` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_rate_hz**(voice_idx\: [int](class_int.md), rate_hz\: [float](class_float.md))
- [float](class_float.md) **get_voice_rate_hz**(voice_idx\: [int](class_int.md)) |const|

The rate of the voice's low-frequency oscillator in Hz.

----

[float](class_float.md) **voice/3/cutoff_hz** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_cutoff_hz**(voice_idx\: [int](class_int.md), cutoff_hz\: [float](class_float.md))
- [float](class_float.md) **get_voice_cutoff_hz**(voice_idx\: [int](class_int.md)) |const|

The frequency threshold of the voice's low-pass filter in Hz.

----

[float](class_float.md) **voice/3/delay_ms** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_delay_ms**(voice_idx\: [int](class_int.md), delay_ms\: [float](class_float.md))
- [float](class_float.md) **get_voice_delay_ms**(voice_idx\: [int](class_int.md)) |const|

The delay of the voice in milliseconds, compared to the original audio.

----

[float](class_float.md) **voice/3/depth_ms** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_depth_ms**(voice_idx\: [int](class_int.md), depth_ms\: [float](class_float.md))
- [float](class_float.md) **get_voice_depth_ms**(voice_idx\: [int](class_int.md)) |const|

The depth of the voice's low-frequency oscillator in milliseconds.

----

[float](class_float.md) **voice/3/level_db** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_level_db**(voice_idx\: [int](class_int.md), level_db\: [float](class_float.md))
- [float](class_float.md) **get_voice_level_db**(voice_idx\: [int](class_int.md)) |const|

The gain of the voice in dB.

----

[float](class_float.md) **voice/3/pan** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_pan**(voice_idx\: [int](class_int.md), pan\: [float](class_float.md))
- [float](class_float.md) **get_voice_pan**(voice_idx\: [int](class_int.md)) |const|

The pan position of the voice.

----

[float](class_float.md) **voice/3/rate_hz** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_rate_hz**(voice_idx\: [int](class_int.md), rate_hz\: [float](class_float.md))
- [float](class_float.md) **get_voice_rate_hz**(voice_idx\: [int](class_int.md)) |const|

The rate of the voice's low-frequency oscillator in Hz.

----

[float](class_float.md) **voice/4/cutoff_hz** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_cutoff_hz**(voice_idx\: [int](class_int.md), cutoff_hz\: [float](class_float.md))
- [float](class_float.md) **get_voice_cutoff_hz**(voice_idx\: [int](class_int.md)) |const|

The frequency threshold of the voice's low-pass filter in Hz.

----

[float](class_float.md) **voice/4/delay_ms** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_delay_ms**(voice_idx\: [int](class_int.md), delay_ms\: [float](class_float.md))
- [float](class_float.md) **get_voice_delay_ms**(voice_idx\: [int](class_int.md)) |const|

The delay of the voice in milliseconds, compared to the original audio.

----

[float](class_float.md) **voice/4/depth_ms** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_depth_ms**(voice_idx\: [int](class_int.md), depth_ms\: [float](class_float.md))
- [float](class_float.md) **get_voice_depth_ms**(voice_idx\: [int](class_int.md)) |const|

The depth of the voice's low-frequency oscillator in milliseconds.

----

[float](class_float.md) **voice/4/level_db** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_level_db**(voice_idx\: [int](class_int.md), level_db\: [float](class_float.md))
- [float](class_float.md) **get_voice_level_db**(voice_idx\: [int](class_int.md)) |const|

The gain of the voice in dB.

----

[float](class_float.md) **voice/4/pan** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_pan**(voice_idx\: [int](class_int.md), pan\: [float](class_float.md))
- [float](class_float.md) **get_voice_pan**(voice_idx\: [int](class_int.md)) |const|

The pan position of the voice.

----

[float](class_float.md) **voice/4/rate_hz** [🔗](class_audioeffectchorus.md)

- |void| **set_voice_rate_hz**(voice_idx\: [int](class_int.md), rate_hz\: [float](class_float.md))
- [float](class_float.md) **get_voice_rate_hz**(voice_idx\: [int](class_int.md)) |const|

The rate of the voice's low-frequency oscillator in Hz.

----

[int](class_int.md) **voice_count** = `2` [🔗](class_audioeffectchorus.md)

- |void| **set_voice_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_voice_count**()

The number of voices in the effect. Value can range from 1 to 4.

----

[float](class_float.md) **wet** = `0.5` [🔗](class_audioeffectchorus.md)

- |void| **set_wet**(value\: [float](class_float.md))
- [float](class_float.md) **get_wet**()

The volume ratio of all voices. Value can range from 0 to 1.

----

## Method Descriptions

[float](class_float.md) **get_voice_cutoff_hz**(voice_idx\: [int](class_int.md)) |const| [🔗](class_audioeffectchorus.md)

Returns the frequency threshold of a given `voice_idx`'s low-pass filter in Hz. Frequencies above this value are removed from the voice.

----

[float](class_float.md) **get_voice_delay_ms**(voice_idx\: [int](class_int.md)) |const| [🔗](class_audioeffectchorus.md)

Returns the delay of a given `voice_idx` in milliseconds, compared to the original audio.

----

[float](class_float.md) **get_voice_depth_ms**(voice_idx\: [int](class_int.md)) |const| [🔗](class_audioeffectchorus.md)

Returns the depth of a given `voice_idx`'s low-frequency oscillator in milliseconds.

----

[float](class_float.md) **get_voice_level_db**(voice_idx\: [int](class_int.md)) |const| [🔗](class_audioeffectchorus.md)

Returns the gain of a given `voice_idx` in dB.

----

[float](class_float.md) **get_voice_pan**(voice_idx\: [int](class_int.md)) |const| [🔗](class_audioeffectchorus.md)

Returns the pan position of a given `voice_idx`. Negative values mean the left channel, positive mean the right.

----

[float](class_float.md) **get_voice_rate_hz**(voice_idx\: [int](class_int.md)) |const| [🔗](class_audioeffectchorus.md)

Returns the rate of a given `voice_idx`'s low-frequency oscillator in Hz.

----

|void| **set_voice_cutoff_hz**(voice_idx\: [int](class_int.md), cutoff_hz\: [float](class_float.md)) [🔗](class_audioeffectchorus.md)

Sets the frequency threshold of a given `voice_idx`'s low-pass filter in Hz. Frequencies above `cutoff_hz` are removed from `voice_idx`. Value can range from 1 to 20500.

----

|void| **set_voice_delay_ms**(voice_idx\: [int](class_int.md), delay_ms\: [float](class_float.md)) [🔗](class_audioeffectchorus.md)

Sets the delay of a given `voice_idx` in milliseconds, compared to the original audio. Value can range from 0 to 50.

----

|void| **set_voice_depth_ms**(voice_idx\: [int](class_int.md), depth_ms\: [float](class_float.md)) [🔗](class_audioeffectchorus.md)

Sets the depth of a given `voice_idx`'s low-frequency oscillator in milliseconds. Value can range from 0 to 20.

----

|void| **set_voice_level_db**(voice_idx\: [int](class_int.md), level_db\: [float](class_float.md)) [🔗](class_audioeffectchorus.md)

Sets the gain of a given `voice_idx` in dB. Value can range from -60 to 24.

----

|void| **set_voice_pan**(voice_idx\: [int](class_int.md), pan\: [float](class_float.md)) [🔗](class_audioeffectchorus.md)

Sets the pan position of a given `voice_idx`. Negative values pan the sound to the left, positive pan to the right. Value can range from -1 to 1.

----

|void| **set_voice_rate_hz**(voice_idx\: [int](class_int.md), rate_hz\: [float](class_float.md)) [🔗](class_audioeffectchorus.md)

Sets the rate of a given `voice_idx`'s low-frequency oscillator in Hz. Value can range from 0.1 to 20.
