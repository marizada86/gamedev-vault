---
title: "AudioEffectDistortion"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectdistortion.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectdistortion.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectdistortion.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8f0df5ac1e80f311da1485f9f9ca09802416f90484625c46a3f23d2931b962ba
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectDistortion

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a distortion audio effect to an audio bus.

Remaps audio samples using a nonlinear function to achieve a distorted sound.

## Description

A "distortion" effect modifies the waveform via a nonlinear mathematical function (see available ones in [Mode](class_audioeffectdistortion.md)), based on the amplitude of the waveform's samples.

**Note:** In a nonlinear function, an input sample at *x* amplitude value, will either have its amplitude increased or decreased to a *y* value, based on the function value at *x*, which is why even at the same [drive](class_audioeffectdistortion.md), the output sound will vary depending on the input's volume. To change the volume while maintaining the output waveform, use [post_gain](class_audioeffectdistortion.md).

In this effect, each type is a different nonlinear function. The different types available are: clip, atan, lofi (bitcrush), overdrive, and waveshape. Every distortion type available here is symmetric: negative amplitude values are affected the same way as positive ones.

Although distortion will always change frequency content, usually by introducing high harmonics, different distortion types offer a range of sound qualities; from "soft" and "warm", to "crunchy" and "abrasive".

For games, it can help simulate sound coming from some saturated device or speaker very efficiently. It can also help the audio stand out in a mix, by introducing higher frequencies and increasing the volume.

**Note:** Although usually imperceptible, an enabled distortion effect still changes the sound even when [drive](class_audioeffectdistortion.md) is set to 0. This is not a bug. If this behavior is undesirable, consider disabling the effect using [AudioServer.set_bus_effect_enabled()](class_audioserver.md).

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [float](class_float.md) | [drive](class_audioeffectdistortion.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [keep_hf_hz](class_audioeffectdistortion.md) | `16000.0` |
| [Mode](class_audioeffectdistortion.md) | [mode](class_audioeffectdistortion.md) | `0` |
| [float](class_float.md) | [post_gain](class_audioeffectdistortion.md) | `0.0` |
| [float](class_float.md) | [pre_gain](class_audioeffectdistortion.md) | `0.0` |

----

## Enumerations

enum **Mode**: [🔗](class_audioeffectdistortion.md)

[Mode](class_audioeffectdistortion.md) **MODE_CLIP** = `0`

Flattens the waveform at 0 dB in a sharp manner. [drive](class_audioeffectdistortion.md) increases amplitude of samples exponentially. This mode functions as a hard clipper if [drive](class_audioeffectdistortion.md) is set to 0, and is the only mode that clips audio signals at 0 dB.

[Mode](class_audioeffectdistortion.md) **MODE_ATAN** = `1`

Flattens the waveform in a smooth manner, following an arctangent curve. The audio decreases in volume, before flattening peaks to `PI * 4.0` (linear value), if it was normalized beforehand.

[Mode](class_audioeffectdistortion.md) **MODE_LOFI** = `2`

Decreases audio bit depth to achieve a low-resolution audio signal, going from 16-bit to 2-bit. Can be used to emulate the sound of early digital audio devices.

[Mode](class_audioeffectdistortion.md) **MODE_OVERDRIVE** = `3`

Emulates the warm distortion produced by a field effect transistor, which is commonly used in solid-state musical instrument amplifiers. [drive](class_audioeffectdistortion.md) has no effect in this mode.

[Mode](class_audioeffectdistortion.md) **MODE_WAVESHAPE** = `4`

Flattens the waveform in a smooth manner, until it reaches a sharp peak at `drive = 1`, following a generic absolute sigmoid function.

----

## Property Descriptions

[float](class_float.md) **drive** = `0.0` [🔗](class_audioeffectdistortion.md)

- |void| **set_drive**(value\: [float](class_float.md))
- [float](class_float.md) **get_drive**()

Distortion intensity. Controls how much of the input audio is affected by the distortion curve by moving from a linear function to a nonlinear one. Value can range from 0 to 1.

----

[float](class_float.md) **keep_hf_hz** = `16000.0` [🔗](class_audioeffectdistortion.md)

- |void| **set_keep_hf_hz**(value\: [float](class_float.md))
- [float](class_float.md) **get_keep_hf_hz**()

High-pass filter, in Hz. Frequencies higher than this value will not be affected by the distortion. Value can range from 1 to 20000.

----

[Mode](class_audioeffectdistortion.md) **mode** = `0` [🔗](class_audioeffectdistortion.md)

- |void| **set_mode**(value\: [Mode](class_audioeffectdistortion.md))
- [Mode](class_audioeffectdistortion.md) **get_mode**()

Distortion type. Changes the nonlinear function used to distort the waveform. See [Mode](class_audioeffectdistortion.md).

----

[float](class_float.md) **post_gain** = `0.0` [🔗](class_audioeffectdistortion.md)

- |void| **set_post_gain**(value\: [float](class_float.md))
- [float](class_float.md) **get_post_gain**()

Gain after the effect, in dB. Value can range from -80 to 24.

----

[float](class_float.md) **pre_gain** = `0.0` [🔗](class_audioeffectdistortion.md)

- |void| **set_pre_gain**(value\: [float](class_float.md))
- [float](class_float.md) **get_pre_gain**()

Gain before the effect, in dB. Value can range from -60 to 60.
