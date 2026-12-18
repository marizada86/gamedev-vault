---
title: "AudioEffectDelay"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectdelay.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectdelay.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectdelay.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a79550d7b9f6089db5139bfd07b0b63936189f820699669e2f5654b7bb7970c7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectDelay

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a delay audio effect to an audio bus.

Emulates an echo by playing the input audio back after a period of time.

## Description

A "delay" effect plays the input audio signal back after a period of time. Each repetition is called a "delay tap" or simply "tap". Delay taps may be played back multiple times to create the sound of a repeating, decaying echo. Delay effects range from a subtle echo to a pronounced blending of previous sounds with new sounds.

See also [AudioEffectReverb](class_audioeffectreverb.md) for a blurry, continuous echo.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [dry](class_audioeffectdelay.md) | `1.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [feedback_active](class_audioeffectdelay.md) | `false` |
| [float](class_float.md) | [feedback_delay_ms](class_audioeffectdelay.md) | `340.0` |
| [float](class_float.md) | [feedback_level_db](class_audioeffectdelay.md) | `-6.0` |
| [float](class_float.md) | [feedback_lowpass](class_audioeffectdelay.md) | `16000.0` |
| [bool](class_bool.md) | [tap1_active](class_audioeffectdelay.md) | `true` |
| [float](class_float.md) | [tap1_delay_ms](class_audioeffectdelay.md) | `250.0` |
| [float](class_float.md) | [tap1_level_db](class_audioeffectdelay.md) | `-6.0` |
| [float](class_float.md) | [tap1_pan](class_audioeffectdelay.md) | `0.2` |
| [bool](class_bool.md) | [tap2_active](class_audioeffectdelay.md) | `true` |
| [float](class_float.md) | [tap2_delay_ms](class_audioeffectdelay.md) | `500.0` |
| [float](class_float.md) | [tap2_level_db](class_audioeffectdelay.md) | `-12.0` |
| [float](class_float.md) | [tap2_pan](class_audioeffectdelay.md) | `-0.4` |

----

## Property Descriptions

[float](class_float.md) **dry** = `1.0` [🔗](class_audioeffectdelay.md)

- |void| **set_dry**(value\: [float](class_float.md))
- [float](class_float.md) **get_dry**()

The volume ratio of the original audio. Value can range from 0 to 1.

----

[bool](class_bool.md) **feedback_active** = `false` [🔗](class_audioeffectdelay.md)

- |void| **set_feedback_active**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_feedback_active**()

If `true`, feedback is enabled, repeating taps after they are played.

----

[float](class_float.md) **feedback_delay_ms** = `340.0` [🔗](class_audioeffectdelay.md)

- |void| **set_feedback_delay_ms**(value\: [float](class_float.md))
- [float](class_float.md) **get_feedback_delay_ms**()

Feedback delay time in milliseconds. Value can range from 0 to 1500.

----

[float](class_float.md) **feedback_level_db** = `-6.0` [🔗](class_audioeffectdelay.md)

- |void| **set_feedback_level_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_feedback_level_db**()

Gain for feedback, in dB. Value can range from -60 to 0.

----

[float](class_float.md) **feedback_lowpass** = `16000.0` [🔗](class_audioeffectdelay.md)

- |void| **set_feedback_lowpass**(value\: [float](class_float.md))
- [float](class_float.md) **get_feedback_lowpass**()

Low-pass filter for feedback, in Hz. Frequencies above this value are filtered out. Value can range from 1 to 16000.

----

[bool](class_bool.md) **tap1_active** = `true` [🔗](class_audioeffectdelay.md)

- |void| **set_tap1_active**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_tap1_active**()

If `true`, the first tap will be enabled.

----

[float](class_float.md) **tap1_delay_ms** = `250.0` [🔗](class_audioeffectdelay.md)

- |void| **set_tap1_delay_ms**(value\: [float](class_float.md))
- [float](class_float.md) **get_tap1_delay_ms**()

First tap delay time in milliseconds, compared to the original audio. Value can range from 0 to 1500.

----

[float](class_float.md) **tap1_level_db** = `-6.0` [🔗](class_audioeffectdelay.md)

- |void| **set_tap1_level_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_tap1_level_db**()

Gain for the first tap, in dB. Value can range from -60 to 0.

----

[float](class_float.md) **tap1_pan** = `0.2` [🔗](class_audioeffectdelay.md)

- |void| **set_tap1_pan**(value\: [float](class_float.md))
- [float](class_float.md) **get_tap1_pan**()

Pan position for the first tap. Negative values pan the sound to the left, positive pan to the right. Value can range from -1 to 1.

----

[bool](class_bool.md) **tap2_active** = `true` [🔗](class_audioeffectdelay.md)

- |void| **set_tap2_active**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_tap2_active**()

If `true`, the second tap will be enabled.

----

[float](class_float.md) **tap2_delay_ms** = `500.0` [🔗](class_audioeffectdelay.md)

- |void| **set_tap2_delay_ms**(value\: [float](class_float.md))
- [float](class_float.md) **get_tap2_delay_ms**()

Second tap delay time in milliseconds, compared to the original audio. Value can range from 0 to 1500.

----

[float](class_float.md) **tap2_level_db** = `-12.0` [🔗](class_audioeffectdelay.md)

- |void| **set_tap2_level_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_tap2_level_db**()

Gain for the second tap, in dB. Value can range from -60 to 0.

----

[float](class_float.md) **tap2_pan** = `-0.4` [🔗](class_audioeffectdelay.md)

- |void| **set_tap2_pan**(value\: [float](class_float.md))
- [float](class_float.md) **get_tap2_pan**()

Pan position for the second tap. Negative values pan the sound to the left, positive pan to the right. Value can range from -1 to 1.
