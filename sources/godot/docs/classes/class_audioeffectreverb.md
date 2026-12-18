---
title: "AudioEffectReverb"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectreverb.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectreverb.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectreverb.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6e7d476ce42d24710d40efe99a2a107b9454400c0ac6b51fd353b5adc5e7a62a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectReverb

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a reverberation audio effect to an audio bus.

Emulates an echo by playing a blurred version of the input audio.

## Description

A "reverb" effect plays the input audio back continuously, decaying over a period of time. It simulates sounds in different kinds of spaces, ranging from small rooms, to big caverns.

See also [AudioEffectDelay](class_audioeffectdelay.md) for a non-blurry type of echo.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [float](class_float.md) | [damping](class_audioeffectreverb.md) | `0.5` |
| --- | --- | --- |
| [float](class_float.md) | [dry](class_audioeffectreverb.md) | `1.0` |
| [float](class_float.md) | [hipass](class_audioeffectreverb.md) | `0.0` |
| [float](class_float.md) | [predelay_feedback](class_audioeffectreverb.md) | `0.4` |
| [float](class_float.md) | [predelay_msec](class_audioeffectreverb.md) | `150.0` |
| [float](class_float.md) | [room_size](class_audioeffectreverb.md) | `0.8` |
| [float](class_float.md) | [spread](class_audioeffectreverb.md) | `1.0` |
| [float](class_float.md) | [wet](class_audioeffectreverb.md) | `0.5` |

----

## Property Descriptions

[float](class_float.md) **damping** = `0.5` [🔗](class_audioeffectreverb.md)

- |void| **set_damping**(value\: [float](class_float.md))
- [float](class_float.md) **get_damping**()

Defines how reflective the imaginary room's walls are. The more reflective, the more high frequency content the reverb has. Value can range from 0 to 1.

----

[float](class_float.md) **dry** = `1.0` [🔗](class_audioeffectreverb.md)

- |void| **set_dry**(value\: [float](class_float.md))
- [float](class_float.md) **get_dry**()

The volume ratio of the original audio. At 0, only the modified audio is outputted. Value can range from 0 to 1.

----

[float](class_float.md) **hipass** = `0.0` [🔗](class_audioeffectreverb.md)

- |void| **set_hpf**(value\: [float](class_float.md))
- [float](class_float.md) **get_hpf**()

High-pass filter allows frequencies higher than a certain cutoff threshold and attenuates frequencies lower than the cutoff threshold. Value can range from 0 to 1.

----

[float](class_float.md) **predelay_feedback** = `0.4` [🔗](class_audioeffectreverb.md)

- |void| **set_predelay_feedback**(value\: [float](class_float.md))
- [float](class_float.md) **get_predelay_feedback**()

Gain of early reflection copies. At higher values, early reflection copies are louder and ring out for longer. Value can range from 0 to 1.

----

[float](class_float.md) **predelay_msec** = `150.0` [🔗](class_audioeffectreverb.md)

- |void| **set_predelay_msec**(value\: [float](class_float.md))
- [float](class_float.md) **get_predelay_msec**()

Time between the original audio and the early reflections of the reverb signal, in milliseconds. Value can range from 20 to 500.

----

[float](class_float.md) **room_size** = `0.8` [🔗](class_audioeffectreverb.md)

- |void| **set_room_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_room_size**()

Dimensions of simulated room. Bigger means more echoes. Value can range from 0 to 1.

----

[float](class_float.md) **spread** = `1.0` [🔗](class_audioeffectreverb.md)

- |void| **set_spread**(value\: [float](class_float.md))
- [float](class_float.md) **get_spread**()

Widens or narrows the stereo image of the reverb tail. At 1, it fully widens. Value can range from 0 to 1.

----

[float](class_float.md) **wet** = `0.5` [🔗](class_audioeffectreverb.md)

- |void| **set_wet**(value\: [float](class_float.md))
- [float](class_float.md) **get_wet**()

The volume ratio of the modified audio. At 0, only the original audio is outputted. Value can range from 0 to 1.
