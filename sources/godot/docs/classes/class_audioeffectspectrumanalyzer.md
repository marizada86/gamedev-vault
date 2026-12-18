---
title: "AudioEffectSpectrumAnalyzer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioeffectspectrumanalyzer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioeffectspectrumanalyzer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioeffectspectrumanalyzer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 43fb0a0c0ea82676786b93df3b9feec4920f41757f243d73fc742f1c04b707c9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioEffectSpectrumAnalyzer

**Inherits:** [AudioEffect](class_audioeffect.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Creates an [AudioEffectInstance](class_audioeffectinstance.md) which performs frequency analysis and exposes results to be accessed in real-time.

## Description

Calculates a Fourier Transform of the audio signal. This effect does not alter the audio. Can be used for creating real-time audio visualizations, like a spectrogram.

This resource configures an [AudioEffectSpectrumAnalyzerInstance](class_audioeffectspectrumanalyzerinstance.md), which performs the actual analysis at runtime. An instance should be obtained with [AudioServer.get_bus_effect_instance()](class_audioserver.md) to make use of this effect.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio effects](../tutorials/audio/audio_effects.md)

- [Audio Spectrum Visualizer Demo](https://store.godotengine.org/asset/godot-foundation/audio-spectrum-demo/)

## Properties

| [float](class_float.md) | [buffer_length](class_audioeffectspectrumanalyzer.md) | `2.0` |
| --- | --- | --- |
| [FFTSize](class_audioeffectspectrumanalyzer.md) | [fft_size](class_audioeffectspectrumanalyzer.md) | `2` |

----

## Enumerations

enum **FFTSize**: [🔗](class_audioeffectspectrumanalyzer.md)

[FFTSize](class_audioeffectspectrumanalyzer.md) **FFT_SIZE_256** = `0`

Use a buffer of 256 samples for the Fast Fourier transform. Lowest latency, but least stable over time.

[FFTSize](class_audioeffectspectrumanalyzer.md) **FFT_SIZE_512** = `1`

Use a buffer of 512 samples for the Fast Fourier transform. Low latency, but less stable over time.

[FFTSize](class_audioeffectspectrumanalyzer.md) **FFT_SIZE_1024** = `2`

Use a buffer of 1024 samples for the Fast Fourier transform. This is a compromise between latency and stability over time.

[FFTSize](class_audioeffectspectrumanalyzer.md) **FFT_SIZE_2048** = `3`

Use a buffer of 2048 samples for the Fast Fourier transform. High latency, but stable over time.

[FFTSize](class_audioeffectspectrumanalyzer.md) **FFT_SIZE_4096** = `4`

Use a buffer of 4096 samples for the Fast Fourier transform. Highest latency, but most stable over time.

[FFTSize](class_audioeffectspectrumanalyzer.md) **FFT_SIZE_MAX** = `5`

Represents the size of the [FFTSize](class_audioeffectspectrumanalyzer.md) enum.

----

## Property Descriptions

[float](class_float.md) **buffer_length** = `2.0` [🔗](class_audioeffectspectrumanalyzer.md)

- |void| **set_buffer_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_buffer_length**()

The length of the buffer to keep, in seconds. Higher values keep data around for longer, but require more memory. Value can range from 0.1 to 4.

----

[FFTSize](class_audioeffectspectrumanalyzer.md) **fft_size** = `2` [🔗](class_audioeffectspectrumanalyzer.md)

- |void| **set_fft_size**(value\: [FFTSize](class_audioeffectspectrumanalyzer.md))
- [FFTSize](class_audioeffectspectrumanalyzer.md) **get_fft_size**()

The size of the [Fast Fourier transform](https://en.wikipedia.org/wiki/Fast_Fourier_transform) buffer. Higher values smooth out the spectrum analysis over time, but have greater latency. The effects of this higher latency are especially noticeable with sudden amplitude changes.
