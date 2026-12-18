---
title: "AudioEffectPitchShift"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectpitchshift.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectpitchshift.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectpitchshift.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4986aa5d55b3821352bb48b9a13c2216b3ca6b15b3641390946d315c32713641
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectPitchShift

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Adds a pitch-shifting audio effect to an audio bus.

Raises or lowers the pitch of the input audio.

## Description

Allows modulation of pitch without modifying speed. All frequencies can be raised or lowered with minimal effect on transients.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

## Properties

| [FFTSize](class_audioeffectpitchshift.md) | [fft_size](class_audioeffectpitchshift.md) | `3` |
| --- | --- | --- |
| [int](class_int.md) | [oversampling](class_audioeffectpitchshift.md) | `4` |
| [float](class_float.md) | [pitch_scale](class_audioeffectpitchshift.md) | `1.0` |

----

## Enumerations

enum **FFTSize**: [🔗](class_audioeffectpitchshift.md)

[FFTSize](class_audioeffectpitchshift.md) **FFT_SIZE_256** = `0`

Use a buffer of 256 samples for the Fast Fourier transform. Lowest latency, but least stable over time.

[FFTSize](class_audioeffectpitchshift.md) **FFT_SIZE_512** = `1`

Use a buffer of 512 samples for the Fast Fourier transform. Low latency, but less stable over time.

[FFTSize](class_audioeffectpitchshift.md) **FFT_SIZE_1024** = `2`

Use a buffer of 1024 samples for the Fast Fourier transform. This is a compromise between latency and stability over time.

[FFTSize](class_audioeffectpitchshift.md) **FFT_SIZE_2048** = `3`

Use a buffer of 2048 samples for the Fast Fourier transform. High latency, but stable over time.

[FFTSize](class_audioeffectpitchshift.md) **FFT_SIZE_4096** = `4`

Use a buffer of 4096 samples for the Fast Fourier transform. Highest latency, but most stable over time.

[FFTSize](class_audioeffectpitchshift.md) **FFT_SIZE_MAX** = `5`

Represents the size of the [FFTSize](class_audioeffectpitchshift.md) enum.

----

## Property Descriptions

[FFTSize](class_audioeffectpitchshift.md) **fft_size** = `3` [🔗](class_audioeffectpitchshift.md)

- |void| **set_fft_size**(value\: [FFTSize](class_audioeffectpitchshift.md))
- [FFTSize](class_audioeffectpitchshift.md) **get_fft_size**()

The size of the [Fast Fourier transform](https://en.wikipedia.org/wiki/Fast_Fourier_transform) buffer. Higher values smooth out the effect over time, but have greater latency. The effects of this higher latency are especially noticeable on audio signals that have sudden amplitude changes.

----

[int](class_int.md) **oversampling** = `4` [🔗](class_audioeffectpitchshift.md)

- |void| **set_oversampling**(value\: [int](class_int.md))
- [int](class_int.md) **get_oversampling**()

The oversampling factor to use. Higher values result in better quality, but are more demanding on the CPU and may cause audio cracking if the CPU can't keep up.

----

[float](class_float.md) **pitch_scale** = `1.0` [🔗](class_audioeffectpitchshift.md)

- |void| **set_pitch_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_pitch_scale**()

The pitch scale to use. `1.0` is the default pitch and plays sounds unaffected. [pitch_scale](class_audioeffectpitchshift.md) can range from 0 (infinitely low pitch, inaudible) to 16 (16 times higher than the initial pitch).
